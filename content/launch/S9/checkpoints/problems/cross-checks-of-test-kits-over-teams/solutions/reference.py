import sys


def total_checks(n, k):
    mod = 10**9 + 7
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    pick = [0] * (n + 1)
    for m in range(k, n + 1):
        pick[m] = fact[m] * inv[k] % mod * inv[m - k] % mod
    composite = [False] * (n + 1)
    primes = []
    for i in range(2, n + 1):
        if not composite[i]:
            primes.append(i)
            for j in range(i * i, n + 1, i):
                composite[j] = True
    every = pick[n]
    total = 0
    for i, p in enumerate(primes):
        a = n // p
        total += every - pick[n - a]  # viz: one
        both = 0
        for q in primes[i + 1:]:
            b = n // q
            both += every - pick[n - a] - pick[n - b] + pick[n - a - b + a // q]  # viz: two
        total += 2 * both
    return total % mod


def main():
    n, k = (int(v) for v in sys.stdin.read().split())
    print(total_checks(n, k))


main()
