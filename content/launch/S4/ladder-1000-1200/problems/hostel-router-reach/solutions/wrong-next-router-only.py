import sys
from bisect import bisect_left

# Mistake: looks only at the first router at or after the room (and only falls back to the
# last router when there is none after it), so a closer router just before the room is missed.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = sorted(int(x) for x in data[2 + n:2 + n + m])
r = 0
for x in a:
    j = bisect_left(b, x)
    d = b[j] - x if j < m else x - b[m - 1]
    r = max(r, d)
print(r)
