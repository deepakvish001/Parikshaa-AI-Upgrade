import sys


def count_plans(n, k, a, b):
    mod = 1000000007
    free = n - k * (a + 1)
    if free < 0:
        return 0
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod  # viz: fact
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    step = b - a + 1
    ways = 0
    for j in range(min(k - 1, free // step) + 1):
        top = free - j * step + k - 1
        term = fact[k] * inv[j] % mod * inv[k - j] % mod * fact[top] % mod * inv[k - 1] % mod * inv[top - k + 1] % mod
        ways = (ways - term if j % 2 else ways + term) % mod  # viz: term
    return ways * n % mod * pow(k, mod - 2, mod) % mod


def main():
    n, k, a, b = map(int, sys.stdin.read().split())
    print(count_plans(n, k, a, b))


main()
