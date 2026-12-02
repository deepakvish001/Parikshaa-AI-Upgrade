import sys
from itertools import repeat
from operator import mul, sub

# Mistake: caps the search at hi = 10^9 "because every value is at most 10^9". With 1 unit per
# hamper, 10^9 in stock and k = 10^9, the answer is 2 * 10^9.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
b = [int(v) for v in data[2 + n:2 + 2 * n]]
lo, hi, ans = 0, 10**9, 0
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if sum(v for v in map(sub, map(mul, a, repeat(mid, n)), b) if v > 0) <= k:
        ans, lo = mid, mid + 1
    else:
        hi = mid - 1
print(ans)
