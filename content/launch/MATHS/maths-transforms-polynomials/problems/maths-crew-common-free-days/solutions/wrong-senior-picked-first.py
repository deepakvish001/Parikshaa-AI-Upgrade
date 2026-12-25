import sys
from operator import add, sub

MOD = 998244353


def supersets(a, op):
    size, h = len(a), 1
    while h < size:
        if h * h < size:
            for j in range(h):
                a[j::2 * h] = map(op, a[j::2 * h], a[j + h::2 * h])
        else:
            for i in range(0, size, 2 * h):
                a[i:i + h] = map(op, a[i:i + h], a[i + h:i + 2 * h])
        h *= 2


def crew_counts(m, k, free, senior):
    # Return a list of m + 1 counts modulo 998244353.
    n, size = len(free), 1 << m
    all_of, juniors = [0] * size, [0] * size
    for mask, s in zip(free, senior):
        all_of[mask] += 1
        if not s:
            juniors[mask] += 1
    supersets(all_of, add)
    supersets(juniors, add)
    choose = [0] * (n + 1)
    choose[k] = 1
    inverse = [0, 1] + [0] * n
    for i in range(2, n + 1):
        inverse[i] = MOD - (MOD // i) * inverse[MOD % i] % MOD
    for c in range(k + 1, n + 1):
        choose[c] = choose[c - 1] * c % MOD * inverse[c - k] % MOD
    less = [0] * (n + 1)
    less[k - 1] = 1
    for c in range(k, n + 1):
        less[c] = less[c - 1] * c % MOD * inverse[c - k + 1] % MOD
    g = [(c - j) * less[c - 1] % MOD if c > j else 0 for c, j in zip(all_of, juniors)]
    supersets(g, sub)
    res = [0] * (m + 1)
    for days in range(size):
        d = bin(days).count("1")
        res[d] += g[days]  # viz: day
    return [v % MOD for v in res]


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n, k = data[:3]
    print(*crew_counts(m, k, data[3:3 + n], data[3 + n:3 + 2 * n]))


main()
