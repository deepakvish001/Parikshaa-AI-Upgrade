import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, S = data[:2]
    edges = [(data[2 + 2 * k], k + 2, data[3 + 2 * k]) for k in range(n - 1)]
    m = len(edges)
    at = [[] for _ in range(n + 1)]
    for e, (u, v, w) in enumerate(edges):
        at[u].append(e)
        at[v].append(e)

    def matchings(items):
        if len(items) < 2:
            yield []
            return
        first, rest = items[0], items[1:]
        yield from matchings(rest)
        for k, other in enumerate(rest):
            for more in matchings(rest[:k] + rest[k + 1:]):
                yield [(first, other)] + more

    best = m
    for choice in itertools.product(*[list(matchings(at[v])) for v in range(1, n + 1)]):
        group = list(range(m))

        def root(x):
            while group[x] != x:
                x = group[x]
            return x

        joins = 0
        for pairs in choice:
            for a, b in pairs:
                group[root(a)] = root(b)
                joins += 1
        length = [0] * m
        for e in range(m):
            length[root(e)] += edges[e][2]
        if max(length, default=0) <= S:
            best = min(best, m - joins)
    print(best)


import itertools
main()
