import sys
from itertools import accumulate, repeat
from operator import ge, sub

# Mistake: starts the search at lo = 0 with ans = 0, as if profits could not be negative.
# When every stretch loses money, it prints 0 instead of the (negative) best average.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
P = [0] + list(accumulate(p))


def reachable(m):
    steps = range(0, m * (n + 1), m) if m != 0 else repeat(0, n + 1)
    Q = list(map(sub, P, steps))
    return any(map(ge, Q[k:], accumulate(Q[:n - k + 1], min)))


lo, hi, ans = 0, max(p), 0
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if reachable(mid):
        ans, lo = mid, mid + 1
    else:
        hi = mid - 1
print(ans)
