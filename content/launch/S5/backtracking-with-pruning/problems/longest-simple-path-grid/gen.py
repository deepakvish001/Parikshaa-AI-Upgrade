# Args: seed rows cols p [mode]. Prints one grid with one S and one E. At most 36 cells are open
# (S, E and the '.' cells together).
# Modes: random (default): each cell is a wall with probability p percent; if more than 36 cells
#            are open, random open cells become walls; S and E are two random open cells.
#        blob: a connected region of exactly p open cells grown from a random cell by adding
#            random neighbours (p <= 36); S and E are two random cells of the region.
#        open: no walls (rows * cols <= 36); S and E are two random cells; p is ignored.
#        corners: no walls; S in the top-left cell, E in the bottom-right cell; p is ignored.
#        room: an open block of (rows - 1) x cols cells, S in its bottom-left cell and E just
#            below S in an extra last row that is otherwise walls. Every walk into the block
#            cuts E off, so the answer is 2. p is ignored.
#        cutoff: an open block of (rows - 2) x cols cells with S in a random cell, a row of walls,
#            and E alone in the last row. E cannot be reached: the answer is -1. p is ignored.
#        adjacent: no walls, E right next to S (the longest walk has to start by going away from E);
#            p is ignored.
#        colour: no walls, S and E two cells of the same chessboard colour, so no walk can use an
#            even number of tiles (catches an answer taken from the number of open tiles); p ignored.
import random
import sys

args = sys.stdin.readline().split()
seed, R, C, p = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LIMIT = 36

g = [['#'] * C for _ in range(R)]
if mode == "random":
    for r in range(R):
        for c in range(C):
            if rng.randrange(100) >= p:
                g[r][c] = '.'
    cells = [(r, c) for r in range(R) for c in range(C) if g[r][c] == '.']
    rng.shuffle(cells)
    while len(cells) > LIMIT:
        r, c = cells.pop()
        g[r][c] = '#'
    while len(cells) < 2:
        r, c = rng.randrange(R), rng.randrange(C)
        if g[r][c] == '#':
            g[r][c] = '.'
            cells.append((r, c))
    s, e = rng.sample(cells, 2)
elif mode == "blob":
    r, c = rng.randrange(R), rng.randrange(C)
    region = [(r, c)]
    g[r][c] = '.'
    while len(region) < p:
        r, c = rng.choice(region)
        dr, dc = rng.choice(((1, 0), (-1, 0), (0, 1), (0, -1)))
        nr, nc = r + dr, c + dc
        if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == '#':
            g[nr][nc] = '.'
            region.append((nr, nc))
    s, e = rng.sample(region, 2)
elif mode in ("open", "corners"):
    g = [['.'] * C for _ in range(R)]
    cells = [(r, c) for r in range(R) for c in range(C)]
    s, e = rng.sample(cells, 2) if mode == "open" else ((0, 0), (R - 1, C - 1))
elif mode == "adjacent":
    g = [['.'] * C for _ in range(R)]
    s = (rng.randrange(R), rng.randrange(C - 1))
    e = (s[0], s[1] + 1)
    if rng.randrange(2):
        s, e = e, s
elif mode == "colour":
    g = [['.'] * C for _ in range(R)]
    cells = [(r, c) for r in range(R) for c in range(C)]
    s = rng.choice(cells)
    e = rng.choice([q for q in cells if q != s and (q[0] + q[1]) % 2 == (s[0] + s[1]) % 2])
elif mode == "room":
    for r in range(R - 1):
        for c in range(C):
            g[r][c] = '.'
    s, e = (R - 2, 0), (R - 1, 0)
elif mode == "cutoff":
    for r in range(R - 2):
        for c in range(C):
            g[r][c] = '.'
    s = (rng.randrange(R - 2), rng.randrange(C))
    e = (R - 1, C - 1)
g[s[0]][s[1]] = 'S'
g[e[0]][e[1]] = 'E'
assert sum(row.count('#') for row in g) >= R * C - LIMIT
print(R, C)
for row in g:
    print("".join(row))
