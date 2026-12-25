import sys
from operator import mul

MOD = 1000000007


def times(x, y):
    cols = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in x]


def count_calendars(n, k, m):
    if n < k:
        return pow(2, n, MOD)
    states = [mask for mask in range(1 << (k - 1)) if bin(mask).count("1") <= m]
    place = {mask: i for i, mask in enumerate(states)}
    size = len(states)
    step = [[0] * size for _ in range(size)]
    for mask in states:
        for day in (0, 1):
            if bin(mask).count("1") + day <= m:
                after = ((mask << 1) | day) & ((1 << (k - 1)) - 1)
                step[place[after]][place[mask]] += 1
    now = [0] * size
    now[0] = 1
    e = n
    while e:
        if e & 1:
            nxt = [0] * size
            for i in range(size):
                nxt[i] = sum(map(mul, step[i], now)) % MOD  # viz: row
            now = nxt
        step = times(step, step)
        e >>= 1
    return sum(now) % MOD


def main():
    print(count_calendars(*map(int, sys.stdin.read().split())))


main()
