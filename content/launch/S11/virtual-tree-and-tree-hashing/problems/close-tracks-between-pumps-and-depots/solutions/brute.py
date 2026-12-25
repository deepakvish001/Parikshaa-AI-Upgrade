import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    tracks = [(next(data), next(data), next(data)) for _ in range(n - 1)]
    days = []
    for _ in range(q):
        x, y = next(data), next(data)
        days.append(([next(data) for _ in range(x)], [next(data) for _ in range(y)]))
    for pumps, depots in days:
        best = None
        for mask in range(1 << (n - 1)):
            cost = 0
            group = list(range(n + 1))

            def root(v):
                while group[v] != v:
                    v = group[v]
                return v

            for i, (a, b, c) in enumerate(tracks):
                if mask >> i & 1:
                    cost += c
                else:
                    group[root(a)] = root(b)
            if not {root(v) for v in pumps} & {root(v) for v in depots}:
                if best is None or cost < best:
                    best = cost
        print(best)


main()
