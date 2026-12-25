import sys


def mast_gap_sum(t, h):
    # t[i], h[i] describe boat i. Return the sum modulo 998244353.
    mod = 998244353
    top = max(t)
    n = len(t)
    mu = [0] * (top + 1)
    mu[1] = 1
    for d in range(1, top + 1):
        if mu[d]:
            for m in range(2 * d, top + 1, d):
                mu[m] -= mu[d]
    divisors = [[] for _ in range(top + 1)]
    for d in range(1, top + 1):
        if mu[d]:
            for m in range(d, top + 1, d):
                divisors[m].append(d)
    group = {}
    for height, teeth in sorted(zip(h, t)):
        for d in divisors[teeth]:
            group.setdefault(d, []).append(height)
    power = [1] * (n + 1)
    for i in range(1, n + 1):
        power[i] = power[i - 1] * 2 % mod
    total = 0
    for d in sorted(group):
        masts = group[d]
        m = len(masts)
        part = 0
        for i, height in enumerate(masts):
            part += height * (power[i] - power[m - 1 - i])
        total += min(mu[d], 0) * (part % mod) if d > 1 else part % mod
    return total % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(mast_gap_sum(data[1::2][:n], data[2::2][:n]))


main()
