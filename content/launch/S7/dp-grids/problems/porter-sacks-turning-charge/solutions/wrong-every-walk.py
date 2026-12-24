import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, turn = data[0], data[1], data[2]
    a = [data[3 + i * m: 3 + (i + 1) * m] for i in range(n)]
    best = [10 ** 18]

    def walk(i, j, last, s):
        s += a[i][j]
        if i == n - 1 and j == m - 1:
            best[0] = min(best[0], s)
            return
        if i + 1 < n:
            walk(i + 1, j, "D", s + (turn if last == "R" else 0))
        if j + 1 < m:
            walk(i, j + 1, "R", s + (turn if last == "D" else 0))

    walk(0, 0, "", 0)
    print(best[0])


main()
