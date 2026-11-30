import sys

sys.setrecursionlimit(10000)


def longest_path(rows):
    r, c = len(rows), len(rows[0])
    w = c + 2
    # The grid with a border of walls, as one flat list: cell (i, j) is at (i + 1) * w + (j + 1).
    free = [False] * ((r + 2) * w)
    start = end = 0
    for i in range(r):
        for j in range(c):
            p = (i + 1) * w + (j + 1)
            free[p] = rows[i][j] != "#"
            if rows[i][j] == "S":
                start = p
            elif rows[i][j] == "E":
                end = p
    steps = (-w, w, -1, 1)
    best = [-1]

    def walk(p, length):
        # The path ends at p and has length cells; p is not marked yet.
        if p == end:
            if length > best[0]:
                best[0] = length
            return
        # SLOW: no pruning at all. Every self-avoiding walk from S is followed to its end,
        # including walks that are already cut off from E: about 10^6 calls on an open 5 x 6 grid.
        free[p] = False  # choose: mark p as used
        for d in steps:
            if free[p + d]:
                walk(p + d, length + 1)  # explore
        free[p] = True  # unchoose

    walk(start, 1)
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
