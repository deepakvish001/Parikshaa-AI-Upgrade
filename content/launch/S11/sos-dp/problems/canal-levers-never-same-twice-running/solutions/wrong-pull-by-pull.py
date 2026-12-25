import sys


M = 998244353


def transform(v):
    size = len(v)
    h = 1
    while h < size:
        for s in range(0, size, 2 * h):
            x = v[s:s + h]
            y = v[s + h:s + 2 * h]
            v[s:s + h] = [(p + r) % M for p, r in zip(x, y)]
            v[s + h:s + 2 * h] = [(p - r) % M for p, r in zip(x, y)]
        h *= 2


def walks(c, n, k):
    # sequences of k pulls for one transform index
    if k == 1:
        return c % M
    d = n - 1
    first, second = c, c * c - n
    for _ in range(k - 2):
        first, second = second, (c * second - d * first) % M
    return second % M
    u, w = 0, 1
    for bit in bin(k - 2)[2:]:
        u, w = u * (2 * w - c * u) % M, (w * w - d * u * u) % M
        if bit == "1":
            u, w = w, (c * w - d * u) % M
    second = c * c - n
    return (second * w - d * c * u) % M


def lever_ways(m, k, a, t):
    size = 1 << m
    cnt = [0] * size
    for x in a:
        cnt[x] += 1
    transform(cnt)
    n = len(a)
    seen = {}
    val = [0] * size
    for x in range(size):
        c = cnt[x] if cnt[x] <= n else cnt[x] - M
        if c not in seen:
            seen[c] = walks(c, n, k)
        val[x] = seen[c]  # viz: each
    transform(val)
    inv = pow(size, M - 2, M)
    return [val[y] * inv % M for y in t]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, m, k = data[:4]
    print(*lever_ways(m, k, data[4:4 + n], data[4 + n:]))


main()
