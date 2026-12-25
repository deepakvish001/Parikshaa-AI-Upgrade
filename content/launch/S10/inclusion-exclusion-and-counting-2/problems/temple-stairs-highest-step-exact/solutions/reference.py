import sys


MOD = 1000000007


def count_climbs(n, a, b, h):
    if max(a, b) > h or (n + b - a) % 2:
        return 0
    inverse = [1] * (n + 2)
    for i in range(2, n + 1):
        inverse[i] = MOD - MOD // i * inverse[MOD % i] % MOD
    row = [1] * (n + 1)
    for j in range(1, n + 1):
        row[j] = row[j - 1] * (n - j + 1) % MOD * inverse[j] % MOD

    def take(start, period):
        value = sum(row[start % period::period])  # viz: take
        return value

    def capped(top):
        if max(a, b) > top:
            return 0
        return take((n + b - a) // 2, top + 2) - take((n + a + b + 2) // 2, top + 2)

    return (capped(h) - capped(h - 1)) % MOD


def main():
    print(count_climbs(*map(int, sys.stdin.read().split())))


main()
