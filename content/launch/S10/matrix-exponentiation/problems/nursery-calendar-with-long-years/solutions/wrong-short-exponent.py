import sys
from operator import mul

MOD = 1000000007


def times(x, y):
    cols = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in x]


def power(base, e):
    result = [[1, 0], [0, 1]]
    while e:
        if e & 1:
            result = times(base, result)
        base = times(base, base)
        e >>= 1
    return result


def month(x):
    return [[0, x % MOD], [1, 1]]


def plants_after(n, k, d, y, g, c):
    m = len(c)
    year = [[1, 0], [0, 1]]
    for x in c:
        year = times(month(x), year)  # viz: month
    block = times(month(d), power(year, k))
    blocks, rest = divmod(n, k * m + 1)
    state = [[y % MOD], [g % MOD]]
    for base, e in ((block, blocks % (MOD - 1)), (year, rest // m)):
        state = times(power(base, e), state)  # viz: jump
    for x in c[:rest % m]:
        state = times(month(x), state)
    return (state[0][0] + state[1][0]) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(plants_after(*data[1:6], data[6:]))


main()
