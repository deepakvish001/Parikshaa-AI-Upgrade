import sys


MOD = 1000000007


def build(limit):
    fact = [1] * (limit + 1)
    for i in range(1, limit + 1):
        fact[i] = fact[i - 1] * i % MOD  # viz: fact
    inverse = [1] * (limit + 1)
    inverse[limit] = pow(fact[limit], MOD - 2, MOD)
    for i in range(limit, 0, -1):
        inverse[i - 1] = inverse[i] * i % MOD
    return fact, inverse


def count_orders(h, p, q, fact, inverse):
    if q < h or h + p - q < 0:
        return 0
    steps = p + q

    def choose(k):
        if k < 0:
            return 0
        top, bottom = 1, 1
        for i in range(1, k + 1):
            top = top * (steps - i + 1) % MOD
            bottom = bottom * i % MOD
        return top * pow(bottom, MOD - 2, MOD) % MOD

    return (choose(q - h) - choose(q - h - 1)) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    t = data[0]
    days = [data[1 + 3 * d:4 + 3 * d] for d in range(t)]
    fact, inverse = build(max(p + q for _, p, q in days))
    for h, p, q in days:
        print(count_orders(h, p, q, fact, inverse))  # viz: day


main()
