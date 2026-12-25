import sys
from itertools import permutations


def main():
    v = list(map(int, sys.stdin.read().split()))
    n, m = v[0], v[1]
    h = v[2:2 + n]
    sheets = [(v[2 + n + 3 * j] - 1, v[3 + n + 3 * j] - 1, v[4 + n + 3 * j]) for j in range(m)]
    best = None
    for order in permutations(range(n)):
        place = [0] * n
        for at, s in enumerate(order):
            place[s] = at
        load = h[:]
        for a, b, w in sheets:
            if place[a] < place[b]:
                load[a] += w
            else:
                load[b] += w
        if best is None or max(load) < best:
            best = max(load)
    print(best)


main()
