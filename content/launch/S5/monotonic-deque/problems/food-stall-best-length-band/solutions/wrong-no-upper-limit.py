# The "at least L days" trick with a running minimum of prefix sums.
# bug: it never drops a start, so stretches longer than R days are allowed too.
import sys

data = sys.stdin.read().split()
n, L, R = int(data[0]), int(data[1]), int(data[2])
p = [int(v) for v in data[3:3 + n]]
pre = [0] * (n + 1)
for i in range(n):
    pre[i + 1] = pre[i] + p[i]
best = None
low = None
for e in range(L, n + 1):
    j = e - L
    low = pre[j] if low is None else min(low, pre[j])
    cand = pre[e] - low
    if best is None or cand > best:
        best = cand
print(best)
