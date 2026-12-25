import sys


def floor_sum(n, m, a, b):
    total = 0
    while True:
        if a >= m:
            total += (n - 1) * n // 2 * (a // m)
            a %= m
        if b >= m:
            total += n * (b // m)
            b %= m
        top = a * n + b
        if top < m:
            return total
        n, b = top // m, top % m
        m, a = a, m


MERTENS = []


def mertens():
    if not MERTENS:
        limit = 10 ** 6
        mu = [1] * (limit + 1)
        prime = [True] * (limit + 1)
        for p in range(2, limit + 1):
            if prime[p]:
                prime[2 * p::p] = [False] * len(range(2 * p, limit + 1, p))
                mu[p::p] = [-v for v in mu[p::p]]
                mu[p * p::p * p] = [0] * len(range(p * p, limit + 1, p * p))
        mu[0] = 0
        total = 0
        for v in mu:
            total += v
            MERTENS.append(total)
    return MERTENS


def count_ratios(n, a, b, c, d):
    prefix = mertens()
    total = 0
    g = 1
    while g <= n:
        m = n // g
        last = n // m
        upper = floor_sum(m, d, c, c)  # viz: upper
        lower = floor_sum(m, b, a, a - 1)  # viz: lower
        weight = 0
        for h in range(g, last + 1):
            if h == 1:
                weight += 1
            elif all(h % q for q in range(2, int(h ** 0.5) + 1)):
                weight -= 1
        total += weight * (upper - lower)
        g = last + 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(count_ratios(*data[1 + 5 * i:6 + 5 * i]))


main()
