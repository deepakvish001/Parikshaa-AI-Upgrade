import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, r = data[0], data[1], data[2]
    t = [0] + data[3:2 + n]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = data[2 + n + 2 * i], data[3 + n + 2 * i]
        out[a].append(b)
    free = [v for v in range(2, n) if out[v]]
    best = None
    for chosen in range(1 << len(free)):
        cut = {v for k, v in enumerate(free) if chosen >> k & 1}
        cost = [0.0] * (n + 1)
        good = [0.0] * (n + 1)
        good[n] = 1.0
        for v in range(n - 1, 0, -1):
            if v in cut or not out[v]:
                cost[v], good[v] = r, 0.0
            else:
                cost[v] = t[v] + sum(cost[u] for u in out[v]) / len(out[v])
                good[v] = sum(good[u] for u in out[v]) / len(out[v])
        if good[1] > 0:
            value = cost[1] / good[1]
            if best is None or value < best:
                best = value
    print("%.6f" % best)


main()
