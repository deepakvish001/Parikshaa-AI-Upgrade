import sys


def best_cooperative(n, fee, crates, staff, par, road):
    # Lists are indexed 1..n (index 0 unused); par and road are used from 2. Return (p, q).
    p, q = 0, 1
    for _ in range(2):
        value = [q * crates[i] - p * staff[i] for i in range(n + 1)]
        got = crates[:]
        cost = staff[:]
        best, at = None, 0
        for v in range(n, 0, -1):
            if best is None or value[v] > best:
                best, at = value[v], v  # viz: top
            if v > 1:
                gain = value[v] - p * road[v]
                if gain > 0:
                    u = par[v]
                    value[u] += gain  # viz: join
                    got[u] += got[v]
                    cost[u] += cost[v] + road[v]
        if best - p * fee <= 0:
            return p, q
        a, b = got[at], cost[at] + fee
        x, y = a, b
        while y:
            x, y = y, x % y
        p, q = a // x, b // x
    return p, q


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, fee = d[0], d[1]
    crates = [0] + d[2:2 + n]
    staff = [0] + d[2 + n:2 + 2 * n]
    par = [0, 0] + d[2 + 2 * n:1 + 3 * n]
    road = [0, 0] + d[1 + 3 * n:4 * n]
    print(*best_cooperative(n, fee, crates, staff, par, road))


main()
