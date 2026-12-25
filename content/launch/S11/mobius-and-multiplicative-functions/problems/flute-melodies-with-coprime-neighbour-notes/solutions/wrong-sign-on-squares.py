import sys


MOD = 1000000007


def count_melodies(m, L, banned):
    mu = [0] * (m + 1)
    mu[1] = 1
    for d in range(1, m + 1):
        for x in range(2 * d, m + 1, d):
            mu[x] -= mu[d]
    omega = [0] * (m + 1)
    for p in range(2, m + 1):
        if omega[p] == 0:
            for x in range(p, m + 1, p):
                omega[x] += 1
    mu = [0] + [(-1) ** omega[x] for x in range(1, m + 1)]
    ok = [1] * (m + 1)
    ok[0] = 0
    for x in banned:
        ok[x] = 0
    ways = ok[:]
    for _ in range(L - 1):
        new = [0] * (m + 1)
        for d in range(1, m + 1):
            if mu[d]:
                value = mu[d] * sum(ways[d::d])  # viz: divisor
                new[d::d] = [v + value for v in new[d::d]]
        ways = [v % MOD if keep else 0 for v, keep in zip(new, ok)]  # viz: step
    return sum(ways) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, L, b = data[0], data[1], data[2]
    print(count_melodies(m, L, data[3:3 + b]))


main()
