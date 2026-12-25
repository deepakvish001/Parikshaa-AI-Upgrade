import sys


def take_minutes(n, r, t, a, b):
    # t[v] is the filming time from mark v (t[0] unused); path i goes from a[i] to b[i]. Return the least expected minutes.
    out = [[] for _ in range(n + 1)]
    for u, v in zip(a, b):
        out[u].append(v)
    value = [0.0] * (n + 1)
    best = 0.0
    while True:
        for v in range(n - 1, 0, -1):
            cut = r + best
            if out[v]:
                go = t[v] + sum(value[u] for u in out[v]) / len(out[v])
                value[v] = go if v == 1 else min(go, cut)
            else:
                value[v] = cut
        if value[1] - best <= 1e-10 * max(1.0, best):
            return value[1]
        best = value[1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, r = data[0], data[1], data[2]
    t = [0] + data[3:2 + n]
    ends = data[2 + n:]
    print("%.6f" % take_minutes(n, r, t, ends[0:2 * m:2], ends[1:2 * m:2]))


import math
main()
