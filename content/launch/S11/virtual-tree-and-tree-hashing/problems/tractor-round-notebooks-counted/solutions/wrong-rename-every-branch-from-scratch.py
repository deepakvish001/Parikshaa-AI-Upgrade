import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:]]
    mod = 1000000007
    below = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        below[parent[v]].append(v)
    known, ways = {}, 1
    for v in range(n, 0, -1):
        order = [v]
        for u in order:
            order.extend(below[u])
        name = {}
        for u in reversed(order):
            name[u] = known.setdefault(tuple(sorted(name[c] for c in below[u])), len(known))
        run, last = 0, None
        for i, shape in enumerate(sorted(name[c] for c in below[v]), 1):
            run = run + 1 if shape == last else 1
            last = shape
            ways = ways * i % mod * pow(run, mod - 2, mod) % mod
    print(ways)


main()
