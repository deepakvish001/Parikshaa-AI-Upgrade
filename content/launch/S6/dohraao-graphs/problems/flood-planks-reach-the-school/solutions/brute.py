import sys


def main():
    data = sys.stdin.read().split()
    r, c, reach = int(data[0]), int(data[1]), int(data[2])
    g = data[3:3 + r]
    big = 10**9
    best = {(i, j): big for i in range(r) for j in range(c) if g[i][j] == "."}
    best[(0, 0)] = 0
    changed = True
    while changed:
        changed = False
        for (i, j) in best:
            for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                for d in range(1, reach + 1):
                    p = (i + a * d, j + b * d)
                    if p in best and best[(i, j)] + (d > 1) < best[p]:
                        best[p] = best[(i, j)] + (d > 1)
                        changed = True
    print(best[(r - 1, c - 1)] if best[(r - 1, c - 1)] < big else -1)


main()
