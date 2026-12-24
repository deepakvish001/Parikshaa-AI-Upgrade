import sys


def main():
    it = iter(int(x) for x in sys.stdin.read().split())
    n, m = next(it), next(it)
    east = [[next(it) for _ in range(m - 1)] for _ in range(n)]
    south = [[next(it) for _ in range(m)] for _ in range(n - 1)]
    sys.setrecursionlimit(5000)

    def go(r, c):
        if r == n - 1 and c == m - 1:
            return 0
        options = []
        if c < m - 1:
            options.append(east[r][c] + go(r, c + 1))
        if r < n - 1:
            options.append(south[r][c] + go(r + 1, c))
        return min(options)

    print(go(0, 0))


main()
