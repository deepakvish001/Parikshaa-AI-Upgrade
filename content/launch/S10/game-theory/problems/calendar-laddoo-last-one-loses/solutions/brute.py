import sys
from functools import lru_cache


@lru_cache(maxsize=None)
def wins(trays):
    if not trays:
        return True
    for i, t in enumerate(trays):
        for left in range(t):
            rest = trays[:i] + trays[i + 1:] + ((left,) if left else ())
            if not wins(tuple(sorted(rest))):
                return True
    return False


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, a = data[0], data[1:]
    total = 0
    for l in range(n):
        for r in range(l, n):
            total += wins(tuple(sorted(a[l:r + 1])))
    print(total)


main()
