import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    w = data[1:n + 1]
    far = 10**15
    d = [[0 if i == j else far for j in range(n)] for i in range(n)]
    for i in range(1, n):
        p, l = data[n + 1 + 2 * (i - 1):n + 3 + 2 * (i - 1)]
        d[i][p - 1] = d[p - 1][i] = l
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
    best = None
    for a in range(n):
        for b in range(a + 1, n):
            cost = sum(w[v] * min(d[a][v], d[b][v]) for v in range(n))
            if best is None or cost < best:
                best = cost
    print(best)


main()
