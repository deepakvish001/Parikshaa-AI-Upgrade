import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[:2]
    chance = data[2:]
    n = r * c
    near = []
    for t in range(n):
        side = ((t - 1, t % c > 0), (t + 1, t % c < c - 1), (t - c, t >= c), (t + c, t < n - c))
        near.append([u for u, ok in side if ok])
    black = [t for t in range(n) if (t // c + t % c) % 2 == 0]
    total = 0
    for market in product(*[[x for x in ((True, p), (False, 100 - p)) if x[1]] for p in chance]):
        weight = 1
        for _, p in market:
            weight *= p
        mate = [-1] * n

        def improve(t, seen):
            for u in near[t]:
                if market[u][0] and u not in seen:
                    seen.add(u)
                    if mate[u] < 0 or improve(mate[u], seen):
                        mate[u] = t
                        return True
            return False

        total += weight * sum(improve(t, set()) for t in black if market[t][0])
    mod = 998244353
    print(total * pow(pow(100, n, mod), mod - 2, mod) % mod)


main()
