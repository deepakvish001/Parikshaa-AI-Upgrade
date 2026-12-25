import sys


def main():
    data = sys.stdin.read().split()
    n, m, L, s, t = map(int, data[:5])
    mod = 1000000007
    edges = [tuple(map(int, data[5 + 3 * i:8 + 3 * i])) for i in range(m)]
    ways = {s: (1, 0)}
    for _ in range(L):
        new = {}
        for u, v, r in edges:
            if u in ways:
                count, arches = ways[u]
                old = new.get(v, (0, 0))
                new[v] = ((old[0] + count) % mod, (old[1] + arches + r * count) % mod)
        ways = new
    print(ways.get(t, (0, 0))[1])


main()
