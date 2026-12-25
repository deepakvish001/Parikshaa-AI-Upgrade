import sys


MOD = 1000000007

TABLES = []


def tables():
    if not TABLES:
        limit = 10 ** 6
        mu = [1] * (limit + 1)
        prime = [True] * (limit + 1)
        for p in range(2, limit + 1):
            if prime[p]:
                prime[2 * p::p] = [False] * len(range(2 * p, limit + 1, p))
                mu[p::p] = [-v for v in mu[p::p]]
                mu[p * p::p * p] = [0] * len(range(p * p, limit + 1, p * p))
        mu[0] = 0
        s0 = [0] * (limit + 1)
        s1 = [0] * (limit + 1)
        s2 = [0] * (limit + 1)
        a = b = c = 0
        for d in range(1, limit + 1):
            v = mu[d]
            if v:
                a += v
                b = (b + v * d) % MOD
                c = (c + v * d * d) % MOD
            s0[d], s1[d], s2[d] = a, b, c
        TABLES.extend([s0, s1, s2])
    return TABLES


def count_wires(n, m, k):
    s0, s1, s2 = tables()
    g = k + 1
    axis = n * max(m - g, 0) + m * max(n - g, 0)  # viz: axis
    a, b = (n - 1) // g, (m - 1) // g
    slant = 0
    d, end = 1, min(a, b)
    while d <= end:
        x, y = a // d, b // d
        last = min(a // x, b // y)
        t = x * (x + 1) // 2
        u = y * (y + 1) // 2
        slant += x * y * n * m * (s0[last] - s0[d - 1])  # viz: block
        slant -= g * (x * n * u + y * m * t) * (s1[last] - s1[d - 1])
        slant += g * g * t * u * (s2[last] - s2[d - 1])
        d = last + 1
    return (axis + 2 * slant) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(count_wires(*data[1 + 3 * i:4 + 3 * i]))


main()
