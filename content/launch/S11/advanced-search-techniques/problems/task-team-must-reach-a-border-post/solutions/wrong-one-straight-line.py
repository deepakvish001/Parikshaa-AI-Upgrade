import sys


def best_team(n, par, a, b):
    # par[i] is the boss of post i (posts from 1, par[0] and par[1] unused). a, b are 0-based.
    # Return (p, q) in lowest terms.
    boss = [par[i + 1] - 1 for i in range(n)]
    cx, cy = a[:], b[:]
    for v in range(1, n):
        cx[v] += cx[boss[v]]
        cy[v] += cy[boss[v]]
    has = set(boss[1:])
    x, y = 0, 1
    for v in range(n):
        if v not in has and cx[v] * y > x * cy[v]:
            x, y = cx[v], cy[v]
    g = math.gcd(x, y)
    return x // g, y // g
    p, q = 0, 1
    while True:
        sum_ = [x * q - y * p for x, y in zip(a, b)]
        cases, people = a[:], b[:]
        cost, cost_a, cost_b = [None] * n, [0] * n, [0] * n
        for v in range(n - 1, -1, -1):
            if cost[v] is None:
                h, ha, hb = sum_[v], cases[v], people[v]
            else:
                h, ha, hb = sum_[v] - cost[v], cases[v] - cost_a[v], people[v] - cost_b[v]
            if v == 0:
                break
            u = boss[v]
            gain, ga, gb = 0, 0, 0
            if sum_[v] > 0:
                gain, ga, gb = sum_[v], cases[v], people[v]
                sum_[u] += gain
                cases[u] += ga
                people[u] += gb
            extra = gain - h
            if cost[u] is None or extra < cost[u]:
                cost[u], cost_a[u], cost_b[u] = extra, ga - ha, gb - hb
        if h <= 0:  # viz: round
            return p, q
        g = math.gcd(ha, hb)
        p, q = ha // g, hb // g


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    par = [0, 0] + d[1:n]
    print(*best_team(n, par, d[n:2 * n], d[2 * n:3 * n]))


import math

main()
