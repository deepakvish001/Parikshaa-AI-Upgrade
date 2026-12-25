import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    INF = 10 ** 12
    d = [[INF] * n for _ in range(n)]
    hops = [[0] * n for _ in range(n)]
    for i in range(m):
        u, v, w = data[2 + 3 * i:5 + 3 * i]
        if w < d[u - 1][v - 1]:
            d[u - 1][v - 1] = w
            hops[u - 1][v - 1] = 1
    best = INF
    for i in range(n):
        if d[i][i] < 0:
            best = 1
    for k in range(n):
        for i in range(n):
            if d[i][k] >= INF:
                continue
            for j in range(n):
                if d[k][j] < INF and d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = max(-INF, d[i][k] + d[k][j])
                    hops[i][j] = hops[i][k] + hops[k][j]
                    if i == j and d[i][i] < 0:
                        best = min(best, hops[i][i])
    print(best if best < INF else -1)


main()
