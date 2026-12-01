import sys

# Bug: a sliding window that moves its left end forward whenever the sum of (r - target) drops below
# zero. That works only when a bad window can never become good again by growing; with days below
# the target followed by very good days, a longer stretch from an earlier start is lost.
data = sys.stdin.buffer.read().split()
n, target = int(data[0]), int(data[1])
r = [int(v) for v in data[2:2 + n]]
best = 0
left = 0
s = 0
for right in range(n):
    s += r[right] - target
    while left <= right and s < 0:
        s -= r[left] - target
        left += 1
    best = max(best, right - left + 1)
print(best)
