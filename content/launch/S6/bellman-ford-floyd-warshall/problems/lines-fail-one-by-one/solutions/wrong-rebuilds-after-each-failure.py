import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    lines = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    down = set()
    INF = 10 ** 12
    for e in data[3 + 3 * m:]:
        down.add(e - 1)
        d = [[INF] * n for _ in range(n)]
        for i in range(n):
            d[i][i] = 0
        for i, (u, v, w) in enumerate(lines):
            if i not in down and u != v and w < d[u - 1][v - 1]:
                d[u - 1][v - 1] = d[v - 1][u - 1] = w
        for k in range(n):
            for i in range(n):
                for j in range(n):
                    if d[i][k] + d[k][j] < d[i][j]:
                        d[i][j] = d[i][k] + d[k][j]
        far = [d[x][y] for x in range(n) for y in range(x + 1, n)]
        print(far.count(INF), sum(v for v in far if v < INF))


main()
