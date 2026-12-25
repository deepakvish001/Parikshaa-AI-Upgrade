import sys


def biggest_sum(n, k):
    mod = 1000000007
    size = n + k + 1
    fact = [1] * size
    for i in range(1, size):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * size
    inv[-1] = pow(fact[-1], mod - 2, mod)
    for i in range(size - 1, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    total = 0
    pick = [fact[k] * inv[j] % mod * inv[k - j] % mod for j in range(min(n, k) + 1)]
    free = [fact[left + k - 1] * inv[left] % mod * inv[k - 1] % mod for left in range(n + 1)]
    for v in range(1, n + 1):
        sign = 1
        for j in range(1, k + 1):
            left = n - j * v
            if left < 0:
                continue
            ways = free[left]
            total = (total + sign * pick[j] * ways) % mod  # viz: term
            sign = -sign
    return total


def main():
    n, k = map(int, sys.stdin.read().split())
    print(biggest_sum(n, k))


main()
