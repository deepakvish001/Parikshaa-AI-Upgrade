import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    r, c = data[0], data[1]
    at = 2
    tables = []
    for rows, cols in ((r, c), (r, c), (r, c - 1), (r - 1, c), (r - 1, c - 1)):
        tables.append([data[at + i * cols:at + (i + 1) * cols] for i in range(rows)])
        at += rows * cols
    day, night, right, down, corner = tables
    best = None
    for code in range(1 << (r * c)):
        s = [[(code >> (i * c + j)) & 1 for j in range(c)] for i in range(r)]
        cost = 0
        for i in range(r):
            for j in range(c):
                cost += night[i][j] if s[i][j] else day[i][j]
                if j + 1 < c and s[i][j] == s[i][j + 1]:
                    cost += right[i][j]
                if i + 1 < r and s[i][j] == s[i + 1][j]:
                    cost += down[i][j]
                if i + 1 < r and j + 1 < c:
                    cost += corner[i][j] * ((s[i][j] != s[i + 1][j + 1]) + (s[i][j + 1] != s[i + 1][j]))
        if best is None or cost < best:
            best = cost
    print(best)


main()
