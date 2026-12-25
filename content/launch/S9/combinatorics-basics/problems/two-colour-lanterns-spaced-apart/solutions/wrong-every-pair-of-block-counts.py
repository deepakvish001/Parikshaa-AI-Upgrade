import sys


def count_rows(n, r, y, p, q):
    mod = 1000000007
    size = n + r + y + 1
    fact = [1] * size
    for i in range(1, size):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * size
    inv[-1] = pow(fact[-1], mod - 2, mod)
    for i in range(size - 1, 0, -1):
        inv[i - 1] = inv[i] * i % mod

    def pick(a, b):
        return fact[a] * inv[b] % mod * inv[a - b] % mod

    def cuts(count, blocks):
        if count == 0 or blocks == 0:
            return int(count == blocks)
        return pick(count - 1, blocks - 1)

    total = 0
    for x in range(r + 1):
        for z in range(y + 1):
            if abs(x - z) > 1:
                continue
            free = n - r - y - (r - x) * p - (y - z) * q
            if free >= 0:
                orders = 2 if x == z and x > 0 else 1
                words = orders * cuts(r, x) * cuts(y, z)
                total = (total + words * pick(free + r + y, r + y)) % mod  # viz: blocks
    return total


def main():
    print(count_rows(*map(int, sys.stdin.read().split())))


main()
