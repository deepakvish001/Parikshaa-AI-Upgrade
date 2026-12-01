import sys
from collections import deque

# Bug: keeps every start in the deque and only pops from the front. Without popping from the
# back, the deque is not sorted by p, so when the oldest start fails the test p[j] - p[front] >= K,
# a newer and lower start behind it is never looked at.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
p = [0] * (n + 1)
for i in range(n):
    p[i + 1] = p[i] + a[i]
best = n + 1
dq = deque()
for j in range(n + 1):
    while dq and p[j] - p[dq[0]] >= k:
        best = min(best, j - dq.popleft())
    dq.append(j)
print(best if best <= n else -1)
