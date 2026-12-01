import sys
from collections import deque

# Plainly correct for small numbers: breadth-first search over the values in a window
# around a and b. A press is "+ any odd number" (that stays in the window) or "- 2".
# Only used on tests where |a| and |b| are small.


def presses(a, b):
    lo, hi = min(a, b) - 10, max(a, b) + 10
    dist = {a: 0}
    q = deque([a])
    while q:
        v = q.popleft()
        if v == b:
            return dist[v]
        nxt = [v - 2] + list(range(v + 1, hi + 1, 2))
        for w in nxt:
            if lo <= w <= hi and w not in dist:
                dist[w] = dist[v] + 1
                q.append(w)
    return -1


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(presses(int(data[2 * i - 1]), int(data[2 * i]))) for i in range(1, t + 1)))
