import sys


M = 998244353


def path(base, length):
    free, used = base, []
    for _ in range(length):
        size = max(len(free), len(used))
        both = [(a + b) % M for a, b in zip(free + [0] * (size - len(free)), used + [0] * (size - len(used)))]
        free, used = both, [0] + free  # viz: edge
    size = max(len(free), len(used))
    return [(a + b) % M for a, b in zip(free + [0] * (size - len(free)), used + [0] * (size - len(used)))]


def count_assignments(n, bans):
    parent = list(range(2 * n))

    def root(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    for x, y in bans:
        parent[root(x - 1)] = root(n + y - 1)
    edges = [0] * (2 * n)
    nodes = [0] * (2 * n)
    for v in range(2 * n):
        nodes[root(v)] += 1
    for x, y in bans:
        edges[root(x - 1)] += 1
    ways = [1]
    for r in range(2 * n):
        e = edges[r]
        if e == 0:
            continue
        if e < nodes[r]:
            ways = path(ways, e)
        else:
            skip = path(ways, e - 1)
            take = [0] + path(ways, e - 3)
            size = max(len(skip), len(take))
            ways = [(a + b) % M for a, b in zip(skip + [0] * (size - len(skip)), take + [0] * (size - len(take)))]
        del ways[n + 1:]
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % M
    return sum((-1) ** j * w * fact[n - j] for j, w in enumerate(ways)) % M


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_assignments(data[0], list(zip(data[2::2], data[3::2]))))


main()
