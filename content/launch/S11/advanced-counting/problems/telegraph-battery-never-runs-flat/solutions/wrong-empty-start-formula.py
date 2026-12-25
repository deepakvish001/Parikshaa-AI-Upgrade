import sys


def count_days(s, a, b, k):
    mod = 1000000007
    end = s + a - k * b
    if end < 0:
        return 0
    n = a + b
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod  # viz: fact
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    if a - k * b < 0:
        return 0
    return (a - k * b + 1) * pow(a + 1, mod - 2, mod) % mod * fact[n] % mod * inv[a] % mod * inv[b] % mod
    good = fact[n] * inv[a] % mod * inv[b] % mod
    j = 0
    while j <= b and end + 1 + j * k <= a:
        length = end + 1 + j * (k + 1)
        first = (end + 1) * fact[length - 1] % mod * inv[j] % mod * inv[length - j] % mod
        rest = fact[n - length] * inv[b - j] % mod * inv[n - length - b + j] % mod
        good = (good - first * rest) % mod  # viz: bad
        j += 1
    return good


def main():
    s, a, b, k = map(int, sys.stdin.read().split())
    print(count_days(s, a, b, k))


main()
