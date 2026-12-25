import sys


def boarding_orders(n, x, k):
    # Count the boarding orders with passenger x at place k, modulo 1000000007.
    M = 1000000007
    top = 2 * n
    fact = [1] * (top + 1)
    for i in range(1, top + 1):
        fact[i] = fact[i - 1] * i % M  # viz: fact
    inv = [1] * (top + 1)
    inv[top] = pow(fact[top], M - 2, M)
    for i in range(top, 0, -1):
        inv[i - 1] = inv[i] * i % M

    def choose(a, b):
        if b < 0 or b > a:
            return 0
        return fact[a] * inv[b] % M * inv[a - b] % M

    cat = [1] * (n + 1)
    for size in range(1, n + 1):
        cat[size] = sum(cat[i] * cat[size - 1 - i] for i in range(size)) % M
    total = 0
    for d in range(max(0, k - 1 - (n - x)), min(x, k)):
        before = (choose(x - 1 + d, d) - choose(x - 1 + d, d - 1)) % M
        m = k - 1 - d
        inside = cat[m]
        u = n - x - m
        h = x - 1 - d
        after = (choose(2 * u + h, u) - choose(2 * u + h, u - 1)) % M
        total = (total + before * inside % M * after) % M  # viz: split
    return total


def main():
    n, x, k = map(int, sys.stdin.read().split())
    print(boarding_orders(n, x, k))


main()
