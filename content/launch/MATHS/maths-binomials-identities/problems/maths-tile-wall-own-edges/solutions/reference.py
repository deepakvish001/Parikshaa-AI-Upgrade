import sys


M = 1000000007


def wall_tile(n, k, left, right):
    # left[i] and right[i] are the edge numbers of row i (index 0 is 0).
    if k == 0:
        return left[n] % M
    if k == n:
        return right[n] % M
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % M
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], M - 2, M)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % M

    def choose(a, b):
        if b < 0 or b > a:
            return 0
        return fact[a] * inv[b] % M * inv[a - b] % M

    total = 0
    for i in range(1, n):
        total = (total + left[i] * choose(n - i - 1, k - 1) + right[i] * choose(n - i - 1, k - i)) % M  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    left = [0] + data[2:2 + n]
    right = [0] + data[2 + n:2 + 2 * n]
    print(wall_tile(n, k, left, right))


main()
