import sys
from collections import deque

# Brute force straight from the definition "fewest adjacent swaps": breadth-first search over every
# string reachable by swapping 2 neighbours, until the first string with all 0s before all 1s.
# Only usable for short strings (the number of strings grows very fast), which is all the brute groups hold.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1][:n]
goal = "0" * s.count("0") + "1" * s.count("1")
dist = {s: 0}
q = deque([s])
while q:
    t = q.popleft()
    if t == goal:
        break
    for i in range(n - 1):
        if t[i] != t[i + 1]:
            u = t[:i] + t[i + 1] + t[i] + t[i + 2:]
            if u not in dist:
                dist[u] = dist[t] + 1
                q.append(u)
print(dist[goal])
