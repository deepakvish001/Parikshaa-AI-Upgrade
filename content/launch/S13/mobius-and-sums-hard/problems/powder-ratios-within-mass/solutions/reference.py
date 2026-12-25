import sys
from itertools import accumulate
from math import isqrt


def count_ratios(n, p, q):
    # Return the number of different ratios x : y with p * x + q * y <= n.
    def pairs(m):
        # all x, y >= 1 with p * x + q * y <= m: add (a * i + b) // c over 0 <= i < k
        k = m // p
        if k == 0:
            return 0
        found, a, b, c = 0, p, m - p * k, q
        while True:
            if a >= c:
                found += k * (k - 1) // 2 * (a // c)
                a %= c
            if b >= c:
                found += k * (b // c)
                b %= c
            last = a * k + b
            if last < c:
                return found
            k, b = divmod(last, c)
            a, c = c, a

    size = min(n, int(n ** (2 / 3)) + 1)
    mu = [1] * (size + 1)
    mu[0] = 0
    prime = bytearray([1]) * (size + 1)
    for v in range(2, size + 1):
        if prime[v]:
            prime[v::v] = bytes(size // v)
            mu[v::v] = [-t for t in mu[v::v]]
            if v * v <= size:
                mu[v * v::v * v] = [0] * (size // (v * v))
    small = list(accumulate(mu))
    far = n // size
    big = [0] * (far + 1)  # big[j] = mu(1) + ... + mu(n // j)
    for j in range(far, 0, -1):
        x = n // j
        s = isqrt(x)
        value = 1 + s * small[s]
        value -= sum([mu[v] * (x // v) for v in range(1, s + 1)])
        cut = min(s, far // j)
        value -= sum(big[2 * j:cut * j + 1:j])
        value -= sum([small[x // i] for i in range(max(2, cut + 1), s + 1)])
        big[j] = value

    limit = n // (p + q)
    total, left, before = 0, 1, 0
    while left <= limit:
        m = n // left
        right = n // m
        upto = small[right] if right <= size else big[m]
        total += (upto - before) * pairs(m)  # viz: block
        before = upto
        left = right + 1
    return total


def main():
    n, p, q = map(int, sys.stdin.read().split())
    print(count_ratios(n, p, q))


main()
