import sys


def safe_orders(cap, s, a, b):
    mod = 1000000007
    if not 0 <= s + a - b <= cap:
        return 0
    n = a + b
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inverse = [1] * (n + 1)
    inverse[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inverse[i - 1] = inverse[i] * i % mod
    ways = [0] * (cap + 1)
    ways[s] = 1
    for _ in range(n):
        ways = [((ways[i - 1] if i else 0) + (ways[i + 1] if i < cap else 0)) % mod for i in range(cap + 1)]
    period = cap + 2
    total = 0
    for x in range(a % period, n + 1, period):
        total += fact[n] * inverse[x] % mod * inverse[n - x] % mod  # viz: plus
    for x in range((b - s - 1) % period, n + 1, period):
        total -= fact[n] * inverse[x] % mod * inverse[n - x] % mod  # viz: minus
    return total % mod


def main():
    cap, s, a, b = map(int, sys.stdin.read().split())
    print(safe_orders(cap, s, a, b))


main()
