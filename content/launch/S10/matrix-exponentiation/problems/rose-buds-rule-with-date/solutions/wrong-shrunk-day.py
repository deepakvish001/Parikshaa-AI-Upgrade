import sys
from operator import mul

MOD = 1000000007


def times(x, y):
    cols = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in x]


def buds_on_day(n, a, b, p, q, r, s):
    if n == 1:
        return a % MOD
    step = [[p, q, r, r + s], [1, 0, 0, 0], [0, 0, 1, 1], [0, 0, 0, 1]]
    state = [b % MOD, a % MOD, 2, 1]
    e = (n - 2) % (MOD - 1)
    while e:
        if e & 1:
            nxt = [0] * 4
            for i in range(4):
                nxt[i] = sum(map(mul, step[i], state)) % MOD  # viz: row
            state = nxt
        step = times(step, step)
        e >>= 1
    return state[0]


def main():
    print(buds_on_day(*map(int, sys.stdin.read().split())))


main()
