import sys


MOD = 998244353


def today_plans(y, z):
    # y[i], z[i] are the stands of aircraft i on the last two days. Return the count modulo MOD.
    n = len(y)
    fact = [1] * (2 * n + 1)
    for i in range(1, 2 * n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * (2 * n + 1)
    inv[2 * n] = pow(fact[2 * n], MOD - 2, MOD)
    for i in range(2 * n, 0, -1):
        inv[i - 1] = inv[i] * i % MOD

    def choose(a, b):
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD

    by_z = [0] * (n + 1)
    for i, stand in enumerate(z):
        by_z[stand] = i
    seen = [False] * n
    ways = [1]
    for first in range(n):
        length, i = 0, first
        while not seen[i]:
            seen[i] = True
            length += 1
            i = by_z[y[i]]
        if length == 0:
            continue
        if length == 1:
            part = [1, 1]
        else:
            m = 2 * length
            part = [1] + [(choose(m - k, k) + choose(m - k - 1, k - 1)) % MOD for k in range(1, length + 1)]
        merged = ways + [0] * length  # viz: cycle
        for k in range(1, length + 1):
            c = part[k]
            merged[k:k + len(ways)] = [(u + c * v) % MOD for u, v in zip(merged[k:k + len(ways)], ways)]
        ways = merged  # viz: merge
    total = 0
    for k in range(n + 1):
        term = ways[k] * fact[n - k]
        total += -term if k % 2 else term
    return total % MOD


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    y = [int(v) for v in data[1:n + 1]]
    z = [int(v) for v in data[n + 1:2 * n + 1]]
    print(today_plans(y, z))


main()
