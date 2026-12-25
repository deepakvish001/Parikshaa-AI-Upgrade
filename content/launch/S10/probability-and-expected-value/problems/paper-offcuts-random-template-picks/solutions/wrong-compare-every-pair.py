import sys


def expected_picks(n, w, h):
    # Return the expected number of picks modulo 998244353.
    mod = 998244353
    order = sorted(range(n), key=lambda i: -w[i])
    heights = sorted(set(h), reverse=True)
    rank = {y: i + 1 for i, y in enumerate(heights)}
    size = len(heights)
    tree = [0] * (size + 1)
    inv = [0, 1] + [0] * (n - 1)
    for x in range(2, n + 1):
        inv[x] = mod - (mod // x) * inv[mod % x] % mod
    total = 0
    for i in range(n):
        cover = 0
        for j in range(n):
            if w[j] >= w[i] and h[j] >= h[i]:
                cover += 1
        total = (total + inv[cover]) % mod
    return total
    first = 0
    while first < n:
        last = first
        while last < n and w[order[last]] == w[order[first]]:
            at = rank[h[order[last]]]
            while at <= size:
                tree[at] += 1
                at += at & -at
            last += 1
        for p in order[first:last]:
            at = rank[h[p]]
            cover = 0
            while at:
                cover += tree[at]
                at &= at - 1
            total = (total + inv[cover]) % mod  # viz: add
        first = last
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(expected_picks(data[0], data[1::2], data[2::2]))


main()
