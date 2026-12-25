import sys


def main():
    data = sys.stdin.read().split()
    n, m, jump = int(data[0]), int(data[1]), int(data[2])
    g = data[3:3 + n]
    sys.setrecursionlimit(10000)

    def go(i, j):
        if g[i][j] == "#":
            return 0
        if i == n - 1 and j == m - 1:
            return 1
        s = 0
        for k in range(1, jump + 1):
            if i + k < n:
                s += go(i + k, j)
            if j + k < m:
                s += go(i, j + k)
        return s

    print(go(0, 0) % 1000000007)


main()
