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
    f, g, c = (f - 1) % (MOD - 1) + 1, g % (MOD - 1), c % (MOD - 1)
    day = [[p, q], [1, 0]]
    start = power(day, f - 1)
    first = [(row[0] * y + row[1] * x) % MOD for row in start]
    jump = power(day, g)
    step = [jump[0] + [0, 0], jump[1] + [0, 0], [1, 0, 1, 0], [0, 1, 0, 1]]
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
