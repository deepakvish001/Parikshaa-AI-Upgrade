import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = [data[2 + i * m: 2 + (i + 1) * m] for i in range(n)]
    totals = []

    def walk(i, j, s):
        s += a[i][j]
        if i == n - 1 and j == m - 1:
            totals.append(s)
            return
        if i + 1 < n:
            walk(i + 1, j, s)
        if j + 1 < m:
            walk(i, j + 1, s)

    walk(0, 0, 0)
    top = max(totals)
    print(top, totals.count(top) % 1000000007)


main()
