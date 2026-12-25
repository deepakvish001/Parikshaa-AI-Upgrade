import sys
from functools import lru_cache


def lucky_bills(lo, hi, k):
    width = len(str(hi))

    def upto(n):
        digits = str(n).zfill(width)

        @lru_cache(maxsize=None)
        def go(i, last, rest, tight):
            if i == width:
                return 1 if rest == 0 else 0
            limit = int(digits[i]) if tight else 9
            total = 0
            for d in range(limit + 1):
                if d != last:
                    total += go(i + 1, d, (rest + d) % k, tight and d == limit)
            return total

        return go(0, -1, 0, True)

    return upto(hi) - upto(lo - 1)


def main():
    lo, hi, k = map(int, sys.stdin.read().split())
    print(lucky_bills(lo, hi, k))


main()
