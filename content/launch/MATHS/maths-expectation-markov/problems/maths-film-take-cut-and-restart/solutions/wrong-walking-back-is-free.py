import sys


def take_minutes(n, r, t, a, b):
    # t[v] is the filming time from mark v (t[0] unused); path i goes from a[i] to b[i]. Return the least expected minutes.
    out = [[] for _ in range(n + 1)]
    for u, v in zip(a, b):
        out[u].append(v)
    r = 0
    cost = [0.0] * (n + 1)
    good = [0.0] * (n + 1)
    best = math.inf
    while True:
        cost[n], good[n] = 0.0, 1.0
        for v in range(n - 1, 0, -1):
            spend, chance = float(r), 0.0
            if out[v]:
                spend = t[v] + sum(cost[u] for u in out[v]) / len(out[v])
                chance = sum(good[u] for u in out[v]) / len(out[v])
                if v > 1 and best < math.inf and spend - r >= chance * best:
                    spend, chance = float(r), 0.0
            cost[v], good[v] = spend, chance  # viz: mark
        value = cost[1] / good[1]
        if value >= best * (1 - 1e-12):
            return best
        best = value


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, r = data[0], data[1], data[2]
    t = [0] + data[3:2 + n]
    ends = data[2 + n:]
    print("%.6f" % take_minutes(n, r, t, ends[0:2 * m:2], ends[1:2 * m:2]))


import math
main()
