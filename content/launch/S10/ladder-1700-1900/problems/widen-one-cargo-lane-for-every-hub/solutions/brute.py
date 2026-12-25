import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:n + 1]
    near = [[] for _ in range(n)]
    for k in range(n - 1):
        u, v, c = data[n + 1 + 3 * k:n + 4 + 3 * k]
        near[u - 1].append((v - 1, c, k))
        near[v - 1].append((u - 1, c, k))

    def collect(v, parent, wide):
        total = a[v]
        for to, c, k in near[v]:
            if to != parent:
                below = collect(to, v, wide)
                total += below if k == wide else min(below, c)
        return total

    sys.setrecursionlimit(10000)
    print(*[max(collect(hub, -1, wide) for wide in range(-1, n - 1)) for hub in range(n)])


main()
