import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    g = [data[2 + i * m: 2 + (i + 1) * m] for i in range(n)]
    routes = []

    def walk(i, j, cells):
        cells = cells + [(i, j)]
        if i == n - 1 and j == m - 1:
            routes.append(cells)
            return
        if i + 1 < n:
            walk(i + 1, j, cells)
        if j + 1 < m:
            walk(i, j + 1, cells)

    walk(0, 0, [])
    best = -10 ** 12
    ends = {(0, 0), (n - 1, m - 1)}
    for a in routes:
        first = set(a)
        for b in routes:
            if a is not b and first & set(b) == ends:
                best = max(best, sum(g[i][j] for i, j in first | set(b)))
    print(best)


main()
