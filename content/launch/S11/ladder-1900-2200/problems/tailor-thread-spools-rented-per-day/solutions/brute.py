import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    col = data[2:]
    best = None
    for cuts in itertools.combinations(range(1, n), k - 1):
        edges = [0, *cuts, n]
        total = 0
        for lo, hi in zip(edges, edges[1:]):
            day = col[lo:hi]
            for colour in set(day):
                places = [p for p, x in enumerate(day) if x == colour]
                total += places[-1] - places[0]
        if best is None or total < best:
            best = total
    print(best)


import itertools
main()
