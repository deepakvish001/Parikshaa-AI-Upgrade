import sys
from collections import deque

# Wrong: starts the best score at 0, as if a score could never be negative, and prints that 0
# when no pair is allowed. With dim hoardings (negative brightness) every real score is below 0.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
x = [int(v) for v in data[2:2 + n]]
h = [int(v) for v in data[2 + n:2 + 2 * n]]
dq = deque()
best = 0
for j in range(n):
    while dq and x[dq[0]] < x[j] - k:
        dq.popleft()
    if dq:
        i = dq[0]
        best = max(best, h[i] - x[i] + h[j] + x[j])
    while dq and h[dq[-1]] - x[dq[-1]] <= h[j] - x[j]:
        dq.pop()
    dq.append(j)
print(best)
