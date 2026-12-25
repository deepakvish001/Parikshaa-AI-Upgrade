import sys
from operator import mul

MOD = 1000000007


def times(x, y):
    cols = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in x]


def count_borders(n, c1, c2, c3):
    first = [[c1, 0, 0], [0, c2, 0], [c1 * c2 % MOD, c1 * c2 % MOD, c3]]
    if n <= 3:
        return sum(first[n - 1]) % MOD
    step = [[0] * 9 for _ in range(9)]
    for last, colours in enumerate((c1, c2, c3)):
        for other in range(3):
            if other != last:
                step[last][3 * last + other] = colours
    for i in range(6):
        step[3 + i][i] = 1
    state = first[2] + first[1] + first[0]
    e = (n - 3) % (MOD - 1)
    while e:
        if e & 1:
            nxt = [0] * 9
            for i in range(9):
                nxt[i] = sum(map(mul, step[i], state)) % MOD  # viz: row
            state = nxt
        step = times(step, step)
        e >>= 1
    return sum(state[:3]) % MOD


def main():
    print(count_borders(*map(int, sys.stdin.read().split())))


main()
