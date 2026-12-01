import sys
from functools import lru_cache

# Plainly correct for small n: try every way to give change. For a 50 there are up to 3 ways
# (20 + 20, 20 + 10 + 10, 10 + 10 + 10 + 10). served(i, t, w) is the most customers from i on
# that can be served with t tens and w twenties in the box. The memo only avoids repeats.
sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
n = int(data[0])
notes = [int(x) for x in data[1:1 + n]]


@lru_cache(maxsize=None)
def served(i, t, w):
    if i == n:
        return 0
    note = notes[i]
    if note == 10:
        return 1 + served(i + 1, t + 1, w)
    if note == 20:
        return 1 + served(i + 1, t - 1, w + 1) if t >= 1 else 0
    best = 0
    for u20, u10 in ((2, 0), (1, 2), (0, 4)):
        if w >= u20 and t >= u10:
            best = max(best, 1 + served(i + 1, t - u10, w - u20))
    return best


k = served(0, 0, 0)
print("YES" if k == n else k + 1)
