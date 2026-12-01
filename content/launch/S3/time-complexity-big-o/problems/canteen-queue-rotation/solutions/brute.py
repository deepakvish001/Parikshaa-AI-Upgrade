import sys
from collections import deque

# Plainly correct: n moves bring everyone back, so do the k mod n moves one by one.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
q = deque(data[2:2 + n])
for _ in range(k % n):
    q.append(q.popleft())
print(" ".join(q))
