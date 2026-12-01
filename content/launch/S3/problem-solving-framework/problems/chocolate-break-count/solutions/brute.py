import sys
from functools import lru_cache

# Plainly correct for small pieces, and it does NOT assume the answer is fixed:
# for an r x c piece it tries every possible first break (every row line and every
# column line) and takes the smallest and the largest total over all choices.
sys.setrecursionlimit(10000)


@lru_cache(maxsize=None)
def best(r, c):
    if r == 1 and c == 1:
        return (0, 0)
    lo, hi = None, None
    for a in range(1, r):
        x, y = best(a, c), best(r - a, c)
        lo = 1 + x[0] + y[0] if lo is None else min(lo, 1 + x[0] + y[0])
        hi = 1 + x[1] + y[1] if hi is None else max(hi, 1 + x[1] + y[1])
    for b in range(1, c):
        x, y = best(r, b), best(r, c - b)
        lo = 1 + x[0] + y[0] if lo is None else min(lo, 1 + x[0] + y[0])
        hi = 1 + x[1] + y[1] if hi is None else max(hi, 1 + x[1] + y[1])
    return (lo, hi)


data = sys.stdin.read().split()
q = int(data[0])
pos = 1
lines = []
for _ in range(q):
    k = int(data[pos])
    pos += 1
    lo = hi = 0
    for _ in range(k):
        r, c = int(data[pos]), int(data[pos + 1])
        pos += 2
        a, b = best(r, c)
        lo += a
        hi += b
    lines.append(f"{lo} {hi}")
print("\n".join(lines))
