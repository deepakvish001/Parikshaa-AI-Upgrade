import sys


def reach(n, res, s, t):
    level = [-1] * n
    level[s] = 0
    queue = [s]
    for u in queue:
        row = res[u]
        for v in range(n):
            if row[v] > 0 and level[v] < 0:
                level[v] = level[u] + 1
                queue.append(v)
    return level


def max_flow(n, res, s, t):
    total = 0
    while True:
        level = reach(n, res, s, t)
        if level[t] < 0:
            return total
        at = [0] * n

        def push(u, limit):
            if u == t:
                return limit
            row = res[u]
            while at[u] < n:
                v = at[u]
                if row[v] > 0 and level[v] == level[u] + 1:
                    got = push(v, min(limit, row[v]))
                    if got:
                        row[v] -= got
                        res[v][u] += got
                        return got
                at[u] += 1
            return 0

        while True:
            got = push(s, 10**9)
            if not got:
                break
            total += got


def fair_shares(k, m, minutes, can):
    # Return a list of k pairs (p, q), the share of each dancer in lowest terms.
    total = [Fraction(0)] * k
    for j in range(m):
        come = [i for i in range(k) if can[i][j] == "1"]
        for i in come:
            total[i] += Fraction(minutes[j], len(come))
    return [(v.numerator, v.denominator) for v in total]
    share = [(0, 1)] * k

    def solve(dancers, slots):
        if not dancers:
            return
        slots = [j for j in slots if any(can[i][j] == "1" for i in dancers)]
        count = len(dancers)
        have = sum(minutes[j] for j in slots)
        if have == 0:
            return
        n = count + len(slots) + 2
        s, t = 0, n - 1
        res = [[0] * n for _ in range(n)]
        for a, i in enumerate(dancers):
            res[s][1 + a] = have
            for b, j in enumerate(slots):
                if can[i][j] == "1":
                    res[1 + a][1 + count + b] = 10**9
        for b, j in enumerate(slots):
            res[1 + count + b][t] = minutes[j] * count
        flow = max_flow(n, res, s, t)  # viz: split
        if flow == have * count:
            g = math.gcd(have, count)
            for i in dancers:
                share[i] = (have // g, count // g)
            return
        level = reach(n, res, s, t)
        poor = [i for a, i in enumerate(dancers) if level[1 + a] >= 0]
        taken = [j for j in slots if any(can[i][j] == "1" for i in poor)]
        rest = [i for i in dancers if i not in poor]  # viz: cut
        solve(poor, taken)
        solve(rest, [j for j in slots if j not in taken])

    solve(list(range(k)), list(range(m)))
    return share


def main():
    d = sys.stdin.read().split()
    k, m = int(d[0]), int(d[1])
    minutes = [int(x) for x in d[2:2 + m]]
    can = d[2 + m:2 + m + k]
    for p, q in fair_shares(k, m, minutes, can):
        print(p, q)


import math
from fractions import Fraction
main()
