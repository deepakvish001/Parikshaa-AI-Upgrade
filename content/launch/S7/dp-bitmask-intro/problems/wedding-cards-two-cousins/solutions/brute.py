import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    t = [d[1 + i * (n + 1):1 + (i + 1) * (n + 1)] for i in range(n + 1)]

    def trip(route):
        total, at = 0, 0
        for x in route:
            total += t[at][x]
            at = x
        return total + t[at][0]

    best = None
    for order in itertools.permutations(range(1, n + 1)):
        for cut in range(n + 1):
            later = max(trip(order[:cut]), trip(order[cut:]))
            if best is None or later < best:
                best = later
    print(best)


import itertools
main()
