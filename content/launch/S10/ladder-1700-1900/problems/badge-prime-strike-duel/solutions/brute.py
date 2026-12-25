import sys
from functools import lru_cache


def moves(state):
    for i, x in enumerate(state):
        rest, p = x, 2
        while p <= rest:
            if rest % p == 0:
                power = p
                while x % power == 0:
                    yield state[:i] + (x // power,) + state[i + 1:]
                    power *= p
                while rest % p == 0:
                    rest //= p
            p += 1


@lru_cache(maxsize=None)
def wins(state):
    return any(not wins(tuple(sorted(s))) for s in moves(state))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    x = data[2:2 + n]
    for k in range(q):
        l, r = data[2 + n + 2 * k], data[3 + n + 2 * k]
        start = tuple(x[l - 1:r])
        print(sum(1 for s in moves(start) if not wins(tuple(sorted(s)))))


main()
