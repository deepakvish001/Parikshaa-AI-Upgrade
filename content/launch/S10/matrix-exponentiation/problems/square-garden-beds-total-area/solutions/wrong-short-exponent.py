import sys
from operator import mul

MOD = 1000000007


def times(x, y):
    cols = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in x]


def total_area(n, a, b, p, q):
    if n == 1:
        return a * a % MOD
    cross = 2 * p * q
    step = [
        [p * p % MOD, q * q % MOD, cross % MOD, 0],
        [1, 0, 0, 0],
        [p % MOD, 0, q % MOD, 0],
        [p * p % MOD, q * q % MOD, cross % MOD, 1],
    ]
    state = [b * b % MOD, a * a % MOD, a * b % MOD, (a * a + b * b) % MOD]
    e = (n - 2) % (MOD - 1)
    while e:
        if e & 1:
            nxt = [0] * 4
            for i in range(4):
                nxt[i] = sum(map(mul, step[i], state)) % MOD  # viz: row
            state = nxt
        step = times(step, step)
        e >>= 1
    return state[3]


def main():
    print(total_area(*map(int, sys.stdin.read().split())))


main()
