import sys


MOD = 1000000007


def turned_away(n, m, f):
    # Return the number of turned away buyers, added over all queues, mod MOD.
    last = m - f - 1
    if last < 0:
        return 0
    total_len = n + m
    top = min(last, n + m)
    inv = [0, 1] + [0] * top
    for i in range(2, top + 1):
        inv[i] = MOD - (MOD // i) * inv[MOD % i] % MOD
    term = 1
    total = 0
    for j in range(top + 1):
        if j:
            term = term * (total_len - j + 1) % MOD * inv[j] % MOD
        total = (total + term) % MOD  # viz: level
    return (total + term * (last - top)) % MOD


def main():
    n, m, f = map(int, sys.stdin.read().split())
    print(turned_away(n, m, f))


main()
