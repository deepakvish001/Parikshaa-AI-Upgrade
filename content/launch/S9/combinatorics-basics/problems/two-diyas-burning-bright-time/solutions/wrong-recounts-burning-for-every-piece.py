import sys


def total_bright(k, l, r):
    mod = 1000000007
    n = len(l)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod

    def choose(a, b):
        if b < 0 or b > a:
            return 0
        return fact[a] * inv[b] % mod * inv[a - b] % mod

    points = sorted([(x, 1) for x in l] + [(x, -1) for x in r])
    total = burning = last = 0
    for at, change in points:
        burning = sum(1 for x, y in zip(l, r) if x <= last and y >= at) if at > last else 0
        ways = (choose(n, k) - choose(n - burning, k) - burning * choose(n - burning, k - 1)) % mod
        total = (total + (at - last) * ways) % mod  # viz: point
        burning += change
        last = at
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(total_bright(data[1], data[2 : 2 + 2 * n : 2], data[3 : 2 + 2 * n : 2]))


main()
