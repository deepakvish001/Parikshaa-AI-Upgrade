import sys
from functools import lru_cache


def main():
    # Tries every way to choose p disjoint pairs (no sorting, no greedy, no binary search) and keeps the best largest
    # gap. Exponential: only for small n.
    data = sys.stdin.buffer.read().split()
    n, p = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]
    INF = float("inf")

    @lru_cache(maxsize=None)
    def best(mask, need):
        # the smallest possible largest gap when `need` pairs are still to be made from the satellites in mask
        if need == 0:
            return 0
        if bin(mask).count("1") < 2 * need:
            return INF
        i = (mask & -mask).bit_length() - 1
        rest = mask & ~(1 << i)
        res = best(rest, need)   # satellite i takes part in no test
        j = rest
        while j:
            b = j & -j
            k = b.bit_length() - 1
            res = min(res, max(abs(h[i] - h[k]), best(rest & ~b, need - 1)))
            j &= j - 1
        return res

    print(best((1 << n) - 1, p))


main()
