import functools
import sys


def options(x):
    out = set()
    q = 2
    while q <= x:
        if x % q == 0 and all(q % r for r in range(2, q)):
            power = q
            while x % power == 0:
                out.add(x // power)
                power *= q
        q += 1
    return sorted(out)


@functools.lru_cache(maxsize=None)
def wins(state):
    for i, x in enumerate(state):
        for y in options(x):
            rest = list(state)
            rest[i] = y
            if not wins(tuple(sorted(rest))):
                return True
    return False


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1 : n + 1]]
    for i, x in enumerate(a):
        for y in options(x):
            rest = list(a)
            rest[i] = y
            if not wins(tuple(sorted(rest))):
                print(i + 1, y)
                return
    print(0, 0)


main()
