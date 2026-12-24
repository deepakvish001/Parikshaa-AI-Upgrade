import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    up = {i: (data[2 * i - 2], data[2 * i - 1]) for i in range(2, n + 1)}
    drops = data[2 * n:2 * n + k]

    def chain(x):
        seen, d = {x: 0}, 0
        while x != 1:
            x, w = up[x]
            d += w
            seen[x] = d
        return seen

    chains = {x: chain(x) for x in drops + [1]}

    def between(a, b):
        return min(chains[a][x] + chains[b][x] for x in chains[a] if x in chains[b])

    best = None
    for order in itertools.permutations(drops):
        at, total = 1, 0
        for x in order:
            total += between(at, x)
            at = x
        best = total if best is None else min(best, total)
    print(best)


import itertools

main()
