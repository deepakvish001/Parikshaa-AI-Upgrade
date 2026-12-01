import sys
from functools import lru_cache

# Brute force: try every way to share the k coupons among the bills (how many coupons each bill gets),
# with a small table: best(i, left) = the smallest total of bills i.. using at most `left` coupons.
# A bill x with c coupons costs x >> c. Fine for the small tests, too slow for big ones.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    prices = [int(x) for x in data[pos:pos + n]]
    pos += n

    @lru_cache(maxsize=None)
    def best(i, left):
        if i == n:
            return 0
        res = None
        for c in range(left + 1):
            v = (prices[i] >> c) + best(i + 1, left - c)
            if res is None or v < res:
                res = v
            if prices[i] >> c == 0:
                break
        return res

    out.append(str(best(0, k)))
print("\n".join(out))
