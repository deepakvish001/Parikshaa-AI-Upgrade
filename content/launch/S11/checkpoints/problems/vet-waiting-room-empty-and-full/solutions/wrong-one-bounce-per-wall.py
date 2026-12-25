import sys


M = 1000000007


def count_mornings(c, s, a, d):
    n = a + d
    fact = [1] * (n + 1)
    for i in range(2, n + 1):
        fact[i] = fact[i - 1] * i % M
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], M - 2, M)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % M

    def every(start, m):
        first = start % m
        total = 0
        for u in (start, start + m):
            if 0 <= u <= n and (u == start or start < 0):
                total += inv[u] * inv[n - u] % M
        return total % M * fact[n] % M

    def paths(lo, hi):
        end = s + a - d
        if not (lo <= s <= hi and lo <= end <= hi):
            return 0
        m = hi - lo + 2
        return (every(a, m) - every(d - 1 - (s - lo), m)) % M

    got = [0] * 4
    walls = [(0, c, 1), (1, c, -1), (0, c - 1, -1), (1, c - 1, 1)]
    for k in range(4):
        lo, hi, sign = walls[k]
        got[k] = sign * paths(lo, hi)  # viz: strip
    return sum(got) % M


def main():
    c, s, a, d = map(int, sys.stdin.read().split())
    print(count_mornings(c, s, a, d))


main()
