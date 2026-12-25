import sys
from itertools import accumulate
from math import isqrt

MOD = 1000000007


def count_logs(n):
    # Return the number of possible logs for a crystal of n grams, modulo MOD.
    top = isqrt(n)
    mu = [1] * (top + 1)
    prime = [True] * (top + 1)
    for p in range(2, top + 1):
        if prime[p]:
            for j in range(p, top + 1, p):
                prime[j] = False
                mu[j] = -mu[j]
            for j in range(p * p, top + 1, p * p):
                mu[j] = 0

    size = min(n, int(n ** 0.62) + 1)
    free = [0] + [1] * size
    for d in range(2, isqrt(size) + 1):
        for j in range(d * d, size + 1, d * d):
            free[j] = 0
    settings = [i for i in range(2, size + 1) if free[i]]
    exact = [0] * (size + 1)  # logs whose settings multiply to v
    exact[1] = 1
    for v in range(1, size // 2 + 1):
        ways, limit = exact[v], size // v
        for i in settings:
            if i > limit:
                break
            exact[v * i] += ways  # viz: grow
    clean = list(accumulate(free))  # clean settings up to x, with 1 counted too
    logs = list(accumulate(exact))

    far = n // size
    big_clean = [0] * (far + 1)  # the same two sums at n // j
    big_logs = [0] * (far + 1)
    for j in range(1, far + 1):
        x = n // j
        big_clean[j] = sum([mu[d] * (x // (d * d)) for d in range(1, isqrt(x) + 1)])
    for j in range(far, 0, -1):
        x = n // j
        s = isqrt(x)
        found = 1 - logs[s] * clean[s]
        for i in settings:
            if i > s:
                break
            found += big_logs[j * i] if j * i <= far else logs[x // i]
        for v in range(1, s + 1):
            found += exact[v] * (big_clean[j * v] if j * v <= far else clean[x // v])  # viz: join
        big_logs[j] = found % MOD
    return big_logs[1]


def main():
    n = int(sys.stdin.readline())
    print(count_logs(n))


main()
