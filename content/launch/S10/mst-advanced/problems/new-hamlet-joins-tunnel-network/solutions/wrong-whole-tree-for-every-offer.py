import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    old = sorted((w, u, v) for u, v, w in ((next(data), next(data), next(data)) for _ in range(n - 1)))
    for _ in range(q):
        k = next(data)
        new = [(c, n + 1, a) for a, c in ((next(data), next(data)) for _ in range(k))]
        tunnels = sorted(old + new)
        dsu = list(range(n + 2))
        total = 0
        for w, x, y in tunnels:
            while dsu[x] != x:
                dsu[x] = x = dsu[dsu[x]]
            while dsu[y] != y:
                dsu[y] = y = dsu[dsu[y]]
            if x != y:
                dsu[x] = y
                total += w
        print(total)


main()
