import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    rows = [data[3 + 3 * i:6 + 3 * i] for i in range(m + q)]

    def table(edges):
        d = [[10 ** 12] * n for _ in range(n)]
        for i in range(n):
            d[i][i] = 0
        for u, v, w in edges:
            if u != v and w < d[u - 1][v - 1]:
                d[u - 1][v - 1] = d[v - 1][u - 1] = w
        for k in range(n):
            for i in range(n):
                for j in range(n):
                    if d[i][k] + d[k][j] < d[i][j]:
                        d[i][j] = d[i][k] + d[k][j]
        return d

    old = table(rows[:m])
    for line in rows[m:]:
        new = table(rows[:m] + [line])
        print(sum(1 for x in range(n) for y in range(x + 1, n) if new[x][y] < old[x][y]))


main()
