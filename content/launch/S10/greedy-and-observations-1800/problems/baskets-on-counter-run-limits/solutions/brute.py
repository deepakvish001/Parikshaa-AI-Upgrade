import sys
from functools import lru_cache


def main():
    v = list(map(int, sys.stdin.read().split()))
    m = v[0]
    c, lim = v[1:1 + m], v[1 + m:1 + 2 * m]

    @lru_cache(maxsize=None)
    def go(left, last, run):
        if sum(left) == 0:
            return ()
        for x in range(m):
            if left[x] and not (x == last and run == lim[x]):
                rest = left[:x] + (left[x] - 1,) + left[x + 1:]
                tail = go(rest, x, run + 1 if x == last else 1)
                if tail is not None:
                    return (x + 1,) + tail
        return None

    row = go(tuple(c), -1, 0)
    print(-1 if row is None else " ".join(map(str, row)))


main()
