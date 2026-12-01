import sys

sys.setrecursionlimit(10000)
MOD = 10**9 + 7

# Brute force: the pick/not-pick tree over every subset, carrying the current min and max.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]


def walk(i, lo, hi):
    if i == n:
        return hi - lo if lo is not None else 0  # the empty subset has no spread
    x = a[i]
    picked = walk(i + 1, x if lo is None else min(lo, x), x if hi is None else max(hi, x))
    return picked + walk(i + 1, lo, hi)


print(walk(0, None, None) % MOD)
