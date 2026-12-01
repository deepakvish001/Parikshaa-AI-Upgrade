import sys

# Bug: checks only the 2 ends of the window, |t[right] - t[left]| <= k. A spike in the middle of
# the window can break the rule while the 2 ends are close, and the window is wrongly accepted.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
t = [int(v) for v in data[2:2 + n]]
best = left = 0
for right in range(n):
    while abs(t[right] - t[left]) > k:
        left += 1
    best = max(best, right - left + 1)
print(best)
