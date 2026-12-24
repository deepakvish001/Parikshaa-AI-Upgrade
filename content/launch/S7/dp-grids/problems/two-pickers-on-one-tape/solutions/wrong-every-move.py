import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, low, high = data[0:4]
    g = [data[4 + i * m: 4 + (i + 1) * m] for i in range(n)]
    best = [-1]

    def go(i, a, b, s):
        if not (0 <= a < m and 0 <= b < m and low <= b - a <= high):
            return
        s += g[i][a] + g[i][b]
        if i == n - 1:
            best[0] = max(best[0], s)
            return
        for x in (-1, 0, 1):
            for y in (-1, 0, 1):
                go(i + 1, a + x, b + y, s)

    for a in range(m):
        for b in range(m):
            go(0, a, b, 0)
    print(best[0])


main()
