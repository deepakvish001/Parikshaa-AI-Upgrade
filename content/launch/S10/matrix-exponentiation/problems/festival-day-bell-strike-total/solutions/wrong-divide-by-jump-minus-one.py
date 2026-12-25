import sys
from operator import mul

MOD = 1000000007


def times(x, y):
    cols = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in x]


def power(base, e):
    result = [[int(i == j) for j in range(len(base))] for i in range(len(base))]
    while e:
        if e & 1:
            result = times(result, base)
        base = times(base, base)
        e >>= 1
    return result


def festival_total(x, y, p, q, f, g, c):
    day = [[p, q], [1, 0]]
    start = power(day, f - 1)
    first = [(row[0] * y + row[1] * x) % MOD for row in start]
    jump = power(day, g)
    a, b, d, e = jump[0][0] - 1, jump[0][1], jump[1][0], jump[1][1] - 1
    inv = pow((a * e - b * d) % MOD, MOD - 2, MOD)
    top = power(jump, c)
    top[0][0] -= 1
    top[1][1] -= 1
    inverse = [[e * inv % MOD, -b * inv % MOD], [-d * inv % MOD, a * inv % MOD]]
    total = times(top, inverse)
    return (total[1][0] * first[0] + total[1][1] * first[1]) % MOD
    state = first + [0, 0]
    e = c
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
    print(festival_total(*map(int, sys.stdin.read().split())))


main()
