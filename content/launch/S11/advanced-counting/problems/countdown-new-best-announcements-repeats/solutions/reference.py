import sys


def count_orders(n, k, rating):
    # n ratings, exactly k shouts. Return the number of different orders modulo 1000000007.
    mod = 1000000007
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [pow(fact[n], mod - 2, mod)] * (n + 1)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod

    def choose(a, b):
        return 0 if b > a else fact[a] * inv[b] % mod * inv[a - b] % mod

    count = {}
    for r in rating:
        count[r] = count.get(r, 0) + 1
    ways = [1] + [0] * k
    placed = 0
    for r in sorted(count, reverse=True):
        c = count[r]
        front = choose(placed + c - 1, c - 1)
        other = choose(placed + c - 1, c)
        placed += c
        top = min(k, placed)
        ways[1:top + 1] = [(x * other + y * front) % mod for x, y in zip(ways[1:top + 1], ways[:top])]  # viz: group
        ways[0] = 0
    return ways[k]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(count_orders(n, k, data[2:]))


main()
