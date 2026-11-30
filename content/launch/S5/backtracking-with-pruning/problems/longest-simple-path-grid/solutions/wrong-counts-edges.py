import sys

sys.setrecursionlimit(10000)


def longest_path(rows):
    r, c = len(rows), len(rows[0])
    w = c + 2
    # The grid with a border of walls, as one flat list: cell (i, j) is at (i + 1) * w + (j + 1).
    free = [False] * ((r + 2) * w)
    colour = [0] * ((r + 2) * w)
    start = end = 0
    for i in range(r):
        for j in range(c):
            p = (i + 1) * w + (j + 1)
            free[p] = rows[i][j] != "#"
            colour[p] = (i + j) % 2
            if rows[i][j] == "S":
                start = p
            elif rows[i][j] == "E":
                end = p
    steps = (-w, w, -1, 1)
    mark = [0] * len(free)
    stamp = [0]
    best = [-1]

    def bound(p):
        # Flood fill from p over free cells not on the path. Returns how many cells of each
        # colour it reaches, and whether E is among them.
        stamp[0] += 1
        s = stamp[0]
        mark[p] = s
        stack = [p]
        count = [0, 0]
        reach_end = False
        while stack:
            q = stack.pop()
            for d in steps:
                x = q + d
                if free[x] and mark[x] != s:
                    mark[x] = s
                    count[colour[x]] += 1
                    if x == end:
                        reach_end = True
                    stack.append(x)
        return count, reach_end

    def walk(p, length):
        # The path ends at p and has length cells; p is not marked yet.
        if p == end:
            if length > best[0]:
                best[0] = length
            return
        count, reach_end = bound(p)
        # Prune 1: E is cut off, so this path can never finish.
        if not reach_end:
            return
        # Prune 2: even using every reachable cell, the path cannot beat best.
        # The next cells alternate colours, starting with the colour other than p's.
        other, same = count[1 - colour[p]], count[colour[p]]
        more = min(other, same + 1) + min(same, other)
        if (more % 2 == 1) != (colour[end] != colour[p]):
            more -= 1
        if length + more <= best[0]:
            return
        free[p] = False  # choose: mark p as used
        for d in steps:
            if free[p + d]:
                walk(p + d, length + 1)  # explore
        free[p] = True  # unchoose

    # BUG: starts the count at 0, so it counts the moves (edges), not the cells on the path.
    walk(start, 0)
    return best[0]


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    k = 1
    out = []
    for _ in range(t):
        r, c = int(data[k]), int(data[k + 1])
        rows = data[k + 2:k + 2 + r]
        k += 2 + r
        out.append(str(longest_path(rows)))
    sys.stdout.write("\n".join(out) + "\n")


main()
