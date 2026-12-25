import sys


M = 998244353

LIMIT = 200000
fact = [1] * (LIMIT + 1)
for i in range(1, LIMIT + 1):
    fact[i] = fact[i - 1] * i % M
inv = [1] * (LIMIT + 1)
inv[LIMIT] = pow(fact[LIMIT], M - 2, M)
for i in range(LIMIT, 0, -1):
    inv[i - 1] = inv[i] * i % M


def choose(a, b):
    if b < 0 or b > a:
        return 0
    top = 1
    bottom = 1
    for i in range(b):
        top = top * (a - i) % M
        bottom = bottom * (i + 1) % M
    return top * pow(bottom, M - 2, M) % M


def coupon_chances(queries):
    # queries: list of (n, g, k, j). Return a list of (put_back, keep) modulo M.
    result = []
    for n, g, k, j in queries:
        one = pow(n, M - 2, M)
        back = choose(k, j) * pow(g * one, j, M) % M * pow((n - g) * one, k - j, M) % M  # viz: back
        ways = choose(g, j) * choose(n - g, k - j) % M
        total = choose(n, k)
        keep = ways * pow(total, M - 2, M) % M  # viz: keep
        result.append((back, keep))
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    queries = [tuple(data[1 + 4 * t:5 + 4 * t]) for t in range(data[0])]
    for back, keep in coupon_chances(queries):
        print(back, keep)


main()
