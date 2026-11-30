import sys
from collections import deque

# Brute force: no recursion. Walk the tree with a queue of group sizes, level by level.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + q])
    queue = deque([n])
    leaves = 0
    while queue:
        g = queue.popleft()
        if g <= 1:
            leaves += 1
        else:
            queue.append(g // 2)
            queue.append(g // 3)
    out.append(str(leaves))
print("\n".join(out))
