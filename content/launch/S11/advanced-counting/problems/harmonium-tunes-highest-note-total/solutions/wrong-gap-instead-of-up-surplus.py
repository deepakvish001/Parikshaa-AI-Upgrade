import sys


def peak_total(a, b):
    mod = 1000000007
    n = a + b
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod  # viz: fact
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    total = 0
    for h in range(1, a + 1 if a >= b else min(a, n - b) + 1):
        ups = a if h <= abs(a - b) else b + h
        total = (total + fact[n] * inv[ups] % mod * inv[n - ups]) % mod  # viz: level
    return total


def main():
    a, b = map(int, sys.stdin.read().split())
    print(peak_total(a, b))


main()
