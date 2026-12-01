import sys
from functools import lru_cache

# Plainly correct for small n (the brute groups have n <= 16): try every way to pair the stalls.
# Take the first stall still free: either it stays alone, or it pairs with any other free stall
# that is at least d away. Memoised over the set of free stalls.
data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
x = [int(v) for v in data[2:2 + n]]


@lru_cache(maxsize=None)
def best(mask):
    if mask == 0:
        return 0
    a = (mask & -mask).bit_length() - 1
    rest = mask & ~(1 << a)
    res = best(rest)
    m = rest
    while m:
        b = (m & -m).bit_length() - 1
        m &= m - 1
        if abs(x[a] - x[b]) >= d:
            res = max(res, 1 + best(rest & ~(1 << b)))
    return res


print(best((1 << n) - 1))
