import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    INF = 10 ** 18
    d = [[INF] * n for _ in range(n)]
    for i in range(n):
        d[i][i] = 0
    for t in range(m):
        u, v, w = data[2 + 3 * t:5 + 3 * t]
        d[u - 1][v - 1] = min(d[u - 1][v - 1], w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if d[i][k] < INF and d[k][j] < INF:
                    d[i][j] = min(d[i][j], max(d[i][k] + d[k][j], -10 ** 15))
    loops = [c for c in range(n) if d[c][c] < 0 and d[0][c] < INF]
    dark = broken = priced = total = 0
    for v in range(n):
        if d[0][v] >= INF:
            dark += 1
        elif any(d[c][v] < INF for c in loops):
            broken += 1
        else:
            priced += 1
            total += d[0][v]
    print(dark, broken, priced, total)


main()
