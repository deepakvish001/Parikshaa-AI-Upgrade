import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    base = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]

    def joined(edges):
        up = list(range(n + 1))

        def root(x):
            while up[x] != x:
                x = up[x]
            return x

        for u, v in edges:
            up[root(u)] = root(v)
        return [root(x) for x in range(n + 1)]

    best = 0
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            edges = base + [(a, b)]
            solid = []
            for i, (u, v) in enumerate(edges):
                left = joined(edges[:i] + edges[i + 1:])
                if left[u] == left[v]:
                    solid.append((u, v))
            group = joined(solid)[1:]
            best = max(best, sum(group.count(g) - 1 for g in group) // 2)
    print(best)


main()
