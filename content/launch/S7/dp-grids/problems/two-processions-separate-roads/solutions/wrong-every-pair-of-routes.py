import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    g = [data[2 + i * m: 2 + (i + 1) * m] for i in range(n)]

    def go(a, b, c, d):
        if a + b == n + m - 3:
            return 0
        top = -10 ** 12
        for x, y in ((a + 1, b), (a, b + 1)):
            for z, w in ((c + 1, d), (c, d + 1)):
                if x < n and y < m and z < n and w < m and (x, y) != (z, w):
                    top = max(top, g[x][y] + g[z][w] + go(x, y, z, w))
        return top

    print(g[0][0] + g[n - 1][m - 1] + go(0, 0, 0, 0))


main()
