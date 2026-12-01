import sys
from collections import deque

data = sys.stdin.read().split()
n = int(data[0])
u = [int(x) for x in data[1:1 + n]]
q = deque(range(n))
turn = [0] * n
t = 0
while q:
    j = q.popleft()
    if any(u[x] > u[j] for x in q):
        q.append(j)
    else:
        t += 1
        turn[j] = t
print(" ".join(map(str, turn)))
