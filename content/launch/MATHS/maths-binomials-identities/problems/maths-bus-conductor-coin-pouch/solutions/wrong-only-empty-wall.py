import sys


M = 1000000007


def count_queues(a, b, c, d):
    if not 0 <= c + a - b <= d:
        return 0
    n = a + b
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % M
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], M - 2, M)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % M
    period = 2 * 10**6 + 5
    total = 0
    for j in range(a % period, n + 1, period):
        total += fact[n] * inv[j] % M * inv[n - j] % M  # viz: plus
    for j in range((b - c - 1) % period, n + 1, period):
        total -= fact[n] * inv[j] % M * inv[n - j] % M  # viz: minus
    return total % M


def main():
    a, b, c, d = map(int, sys.stdin.read().split())
    print(count_queues(a, b, c, d))


main()
