import sys


def phi(x):
    result = x
    p = 2
    while p * p <= x:
        if x % p == 0:
            while x % p == 0:
                x //= p
            result -= result // p
        p += 1
    if x > 1:
        result -= result // x
    return result


def count_loops(n, k):
    mod = 1000000007
    lengths = []
    d = 1
    while d * d <= n:
        if n % d == 0:
            lengths.append(d)
            if d * d != n:
                lengths.append(n // d)
        d += 1
    total = 0
    for ring in sorted(lengths):
        shifts = k if ring % k == 0 else 1
        total = (total + phi(ring) * shifts * pow(k, n // ring, mod)) % mod  # viz: ring
    return total * pow(n * k % mod, mod - 2, mod) % mod  # viz: avg


def gcd(x, y):
    while y:
        x, y = y, x % y
    return x


def main():
    n, k = map(int, sys.stdin.read().split())
    print(count_loops(n, k))


main()
