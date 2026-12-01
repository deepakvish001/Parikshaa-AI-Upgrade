import sys
from collections import deque

# Mistake: prints the most negative entry of each window (the biggest loss) instead of the first
# loss from the left. It uses a correct sliding minimum, so it is fast, but it answers another
# question.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
dq = deque()
out = []
for i in range(n):
    while dq and a[dq[-1]] >= a[i]:
        dq.pop()
    dq.append(i)
    if dq[0] < i - k + 1:
        dq.popleft()
    if i >= k - 1:
        m = a[dq[0]]
        out.append(m if m < 0 else 0)
print(" ".join(map(str, out)))
