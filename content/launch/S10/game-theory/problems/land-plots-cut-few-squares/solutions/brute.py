import sys
from functools import lru_cache


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    plots = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]

    def moves(a, b):
        if a == 0 or b == 0:
            return
        s, t = min(a, b), max(a, b)
        c = 1
        while c <= k and c * s <= t:
            yield c, (s, t - c * s)
            c += 1

    @lru_cache(maxsize=None)
    def g(a, b):
        seen = {g(*nxt) for _, nxt in moves(a, b)}
        v = 0
        while v in seen:
            v += 1
        return v

    total = 0
    for a, b in plots:
        total ^= g(a, b)
    good = []
    for i, (a, b) in enumerate(plots):
        for c, nxt in moves(a, b):
            if total ^ g(a, b) ^ g(*nxt) == 0:
                good.append((i + 1, c))
    if good:
        print(len(good), good[0][0], good[0][1])
    else:
        print(0, 0, 0)


main()
