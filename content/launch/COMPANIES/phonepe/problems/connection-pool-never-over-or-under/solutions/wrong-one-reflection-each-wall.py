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
    total = 0
    for x, sign in ((a, 1), (b - s - 1, -1), (b - s + cap + 1, -1)):
        if 0 <= x <= n:
            total += sign * (fact[n] * inverse[x] % mod * inverse[n - x] % mod)
    return total % mod


def main():
    cap, s, a, b = map(int, sys.stdin.read().split())
    print(safe_orders(cap, s, a, b))


main()
