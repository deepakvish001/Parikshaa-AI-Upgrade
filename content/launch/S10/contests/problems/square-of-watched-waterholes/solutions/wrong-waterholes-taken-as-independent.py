import sys


def expected_grant(n, patrols):
    # patrols holds triples (l, r, p). Return the expected grant modulo 998244353.
    mod = 998244353
    hundred = pow(100, mod - 2, mod)
    keep = [0] + [(100 - p) * hundred % mod for p in range(1, 100)]
    back = [0] + [pow(keep[p], mod - 2, mod) for p in range(1, 100)]
    starts = [[] for _ in range(n + 2)]
    ends = [[] for _ in range(n + 2)]
    for l, r, p in patrols:
        starts[l].append(p)
        ends[r + 1].append((l, p))
    size = 1
    while size <= n:
        size *= 2
    value = [0] * (2 * size)
    lazy = [1] * (2 * size)

    def scale(count, factor):
        node = size + count
        while node > 1:
            if node & 1:
                value[node - 1] = value[node - 1] * factor % mod
                lazy[node - 1] = lazy[node - 1] * factor % mod
            node >>= 1
            value[node] = (value[2 * node] + value[2 * node + 1]) * lazy[node] % mod

    alone = 1
    single = 0
    pairs = 0
    for y in range(1, n + 1):
        before = alone
        for p in starts[y]:
            alone = alone * keep[p] % mod
        for _, p in ends[y]:
            alone = alone * back[p] % mod
        if y > 1:
            node = size + y - 2
            value[node] = before
            node >>= 1
            while node:
                value[node] = (value[2 * node] + value[2 * node + 1]) * lazy[node] % mod
                node >>= 1
        for l, p in ends[y]:
            if l > 1:
                scale(l - 1, back[p])
        for p in starts[y]:
            if y > 1:
                scale(y - 1, keep[p])
        single = (single + alone) % mod
        pairs = (pairs + alone * (single - alone)) % mod
    return (n * n - 2 * n * single + single + 2 * pairs) % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(expected_grant(data[0], list(zip(data[2::3], data[3::3], data[4::3]))))


main()
