# Args: seed t r c maxh [mode]. Prints one test file with t roofs of r x c tiles.
# r = 0 or c = 0 picks a random size in 1..6 for that side, per roof. Heights are in 0..maxh.
# Modes: random (default),
#        bowl (a high rim around a low inside: lots of water, the total passes 2^31 for big roofs),
#        leak (a bowl with a few low gaps in the rim: water must find the gap along a bent path),
#        maze (high walls with a long winding channel of height 0 that reaches a gap in the rim:
#              the channel holds water up to the gap height; a sweep-until-nothing-changes method
#              needs one sweep for every step the channel turns back),
#        pits (many small pits that only touch at corners: tests 4 neighbours, not 8),
#        terrace (smooth heights that change by at most 1 between neighbours),
#        spiral (one channel that spirals in to the middle and opens to the rim at half the wall height:
#                very long paths, deep for recursion),
#        rings (square walls inside each other, higher towards the middle: pools at different levels, so
#               one level for the whole roof is wrong).
import random
import sys

args = sys.stdin.readline().split()
seed, t, r0, c0, maxh = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def roof(rows, cols):
    if mode == "bowl":
        g = [[rng.randint(0, maxh // 10) for _ in range(cols)] for _ in range(rows)]
        for i in range(rows):
            for j in range(cols):
                if i in (0, rows - 1) or j in (0, cols - 1):
                    g[i][j] = rng.randint(maxh * 9 // 10, maxh)
        return g
    if mode == "leak":
        g = [[rng.randint(0, maxh // 2) for _ in range(cols)] for _ in range(rows)]
        rim = [(i, j) for i in range(rows) for j in range(cols) if i in (0, rows - 1) or j in (0, cols - 1)]
        for i, j in rim:
            g[i][j] = maxh
        for _ in range(rng.randint(1, 3)):
            i, j = rng.choice(rim)
            g[i][j] = rng.randint(0, maxh // 3)
        return g
    if mode == "maze":
        wall, gap = maxh, maxh // 2
        g = [[wall] * cols for _ in range(rows)]
        # channel rows 1, 3, 5, ... joined at alternating ends, from row 1 to the last channel row
        crow = list(range(1, rows - 1, 2))
        for k, i in enumerate(crow):
            for j in range(1, cols - 1):
                g[i][j] = 0
            if k + 1 < len(crow):
                jj = cols - 2 if k % 2 == 0 else 1
                g[i + 1][jj] = 0
        if crow:
            g[crow[-1]][0 if len(crow) % 2 == 1 else cols - 1] = gap
        return g
    if mode == "pits":
        g = [[maxh] * cols for _ in range(rows)]
        for i in range(1, rows - 1):
            for j in range(1, cols - 1):
                if (i + j) % 2 == 0:
                    g[i][j] = rng.randint(0, maxh // 2)
        g[0][0] = 0
        g[rows - 1][cols - 1] = 0
        return g
    if mode == "spiral":
        g = [[maxh] * cols for _ in range(rows)]
        if rows < 3 or cols < 3:
            return g
        i, j, d = 1, 1, 0
        step = ((0, 1), (1, 0), (0, -1), (-1, 0))
        g[1][1] = 0
        g[1][0] = maxh // 2
        turns = 0
        while turns < 2:
            di, dj = step[d]
            x, y = i + di, j + dj
            ax, ay = x + di, y + dj
            if 0 < x < rows - 1 and 0 < y < cols - 1 and g[x][y] == maxh and not (0 < ax < rows - 1 and 0 < ay < cols - 1 and g[ax][ay] != maxh):
                i, j, turns = x, y, 0
                g[i][j] = 0
            else:
                d = (d + 1) % 4
                turns += 1
        return g
    if mode == "rings":
        depth = max(1, min(rows, cols) // 2)
        g = [[0] * cols for _ in range(rows)]
        for i in range(rows):
            for j in range(cols):
                ring = min(i, j, rows - 1 - i, cols - 1 - j)
                if ring % 4 == 0:
                    g[i][j] = maxh * (ring + depth) // (2 * depth)
                else:
                    g[i][j] = rng.randint(0, maxh // 10)
        return g
    if mode == "terrace":
        g = [[0] * cols for _ in range(rows)]
        for i in range(rows):
            for j in range(cols):
                base = g[i - 1][j] if i > 0 else (g[i][j - 1] if j > 0 else rng.randint(0, maxh))
                g[i][j] = min(maxh, max(0, base + rng.randint(-1, 1)))
        return g
    return [[rng.randint(0, maxh) for _ in range(cols)] for _ in range(rows)]


lines = [str(t)]
for _ in range(t):
    rows = r0 if r0 > 0 else rng.randint(1, 6)
    cols = c0 if c0 > 0 else rng.randint(1, 6)
    g = roof(rows, cols)
    lines.append(f"{rows} {cols}")
    for row in g:
        lines.append(" ".join(map(str, row)))
print("\n".join(lines))
