import sys
from itertools import permutations


def main():
    v = list(map(int, sys.stdin.read().split()))
    n = v[0]
    stalls = [(v[1 + 3 * i], v[2 + 3 * i], v[3 + 3 * i]) for i in range(n)]
    for count in range(1, n + 1):
        best = None
        for order in permutations(stalls[:count]):
            total = sum(w for w, a, b in order)
            before, cost = 0, 0
            for w, a, b in order:
                cost += a * before + b * (total - before - w)
                before += w
            if best is None or cost < best:
                best = cost
        print(best)


main()
