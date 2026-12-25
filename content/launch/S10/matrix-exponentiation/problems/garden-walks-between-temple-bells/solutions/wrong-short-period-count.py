import sys
from operator import mul

MOD = 1000000007


def times(x, y):
    cols = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in x]


def power(base, e):
    size = len(base)
    result = [[int(i == j) for j in range(size)] for i in range(size)]
    while e:
        if e & 1:
            result = times(result, base)
        base = times(base, base)  # viz: square
        e >>= 1
    return result


def bell_walks(k, paths, n, m):
    # paths holds (u, v, w) with beds numbered from 1.
    size = 5 * k
    step = [[0] * size for _ in range(size)]
    for u, v, w in paths:
        step[u - 1][(w - 1) * k + v - 1] += 1
    for i in range(k, size):
        step[i][i - k] = 1
    period = [row[:k] for row in power(step, m)[:k]]
    rest = [row[:k] for row in power(step, n % m)[:k]]
    return times(times(power(period, (n // m) % (MOD - 1))[:1], rest), [[int(i == k - 1)] for i in range(k)])[0][0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, e, n, m = data[:4]
    paths = [data[4 + 3 * i: 7 + 3 * i] for i in range(e)]
    print(bell_walks(k, paths, n, m))


main()
