import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    at = 2
    side = []
    for _ in range(n):
        side.append(data[at:at + m - 1])
        at += m - 1
    below = []
    for _ in range(n - 1):
        below.append(data[at:at + m])
        at += m
    plot = [[0] * m for _ in range(n)]
    best = [0]

    def total():
        s = 0
        for i in range(n):
            for j in range(m):
                if j + 1 < m and plot[i][j] != plot[i][j + 1]:
                    s += side[i][j]
                if i + 1 < n and plot[i][j] != plot[i + 1][j]:
                    s += below[i][j]
        return s

    def go(number):
        free = [(i, j) for i in range(n) for j in range(m) if plot[i][j] == 0]
        if not free:
            best[0] = max(best[0], total())
            return
        a, b = free[0]
        for c in range(a, n):
            for d in range(b, m):
                cells = [(i, j) for i in range(a, c + 1) for j in range(b, d + 1)]
                if any(plot[i][j] for i, j in cells):
                    break
                for i, j in cells:
                    plot[i][j] = number
                go(number + 1)
                for i, j in cells:
                    plot[i][j] = 0

    go(1)
    print(best[0])


main()
