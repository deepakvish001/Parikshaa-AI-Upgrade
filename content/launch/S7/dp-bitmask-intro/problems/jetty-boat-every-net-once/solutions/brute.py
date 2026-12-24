import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    t = [d[1 + i * (n + 1):1 + (i + 1) * (n + 1)] for i in range(n + 1)]
    best = None
    for order in itertools.permutations(range(1, n + 1)):
        at, total = 0, 0
        for x in order:
            total += t[at][x]
            at = x
        if best is None or total < best:
            best = total
    print(best)


import itertools
main()
