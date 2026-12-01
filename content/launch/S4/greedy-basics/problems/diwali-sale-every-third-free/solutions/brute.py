import sys
from functools import lru_cache

# Plainly correct, no greedy: try every way to split the items into bills of 1, 2 or 3 items.
# best(mask) = the least you pay for the items in mask. The lowest-numbered item in mask goes into
# some bill with 0, 1 or 2 other items from mask; a bill of 3 frees its cheapest item.
data = sys.stdin.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]


@lru_cache(maxsize=None)
def best(mask):
    if mask == 0:
        return 0
    i = (mask & -mask).bit_length() - 1
    rest = mask & ~(1 << i)
    others = [j for j in range(n) if rest >> j & 1]
    res = p[i] + best(rest)
    for a in range(len(others)):
        j = others[a]
        res = min(res, p[i] + p[j] + best(rest & ~(1 << j)))
        for b in range(a + 1, len(others)):
            k = others[b]
            trio = [p[i], p[j], p[k]]
            res = min(res, sum(trio) - min(trio) + best(rest & ~(1 << j) & ~(1 << k)))
    return res


print(best((1 << n) - 1))
