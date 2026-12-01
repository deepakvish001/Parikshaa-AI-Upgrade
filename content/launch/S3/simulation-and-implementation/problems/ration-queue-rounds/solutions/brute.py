import sys
from collections import deque

# Plainly correct and slow: the literal queue. The front person gets min(k, what is left);
# if something is still left, they go to the back. Only for small needs.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
q = deque((i + 1, int(data[2 + i])) for i in range(n))
order = []
while q:
    who, left = q.popleft()
    left -= min(k, left)
    if left == 0:
        order.append(who)
    else:
        q.append((who, left))
print(" ".join(map(str, order)))
