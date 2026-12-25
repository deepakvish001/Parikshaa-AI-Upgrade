import sys


def counter_days(n, f, s, b, queries):
    # f, s, b are indexed from 1. queries is a list of (x, y). Return the answers mod 998244353.
    mod = 998244353
    inv = [0, 1]
    for k in range(2, 101):
        inv.append(mod - (mod // k) * inv[mod % k] % mod)
    total = [0] * (n + 1)
    for i in range(1, n + 1):
        back = 100 - f[i] - s[i]
        days = (100 + back * (total[i - 1] - total[min(b[i], i - 1)])) % mod * inv[f[i]] % mod
        total[i] = (total[i - 1] + days) % mod  # viz: counter
    return [(total[y - 1] - total[x - 1]) % mod for x, y in queries]


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    f = [0] + [int(v) for v in data[2:2 + 3 * n:3]]
    s = [0] + [int(v) for v in data[3:2 + 3 * n:3]]
    b = [0] + [int(v) for v in data[4:2 + 3 * n:3]]
    rest = [int(v) for v in data[2 + 3 * n:]]
    queries = list(zip(rest[::2], rest[1::2]))
    print(*counter_days(n, f, s, b, queries), sep="\n")


main()
