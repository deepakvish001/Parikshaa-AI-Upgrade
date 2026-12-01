import sys
from itertools import combinations

# Plainly correct: try every way to cut the n chapters into k non-empty blocks (choose k - 1 cut
# points), find the smallest possible largest block, then among the splits that reach it pick the
# one whose block lengths, read from reader 1, are largest first. Only for small n.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
p = [int(v) for v in data[2:2 + n]]
pre = [0]
for v in p:
    pre.append(pre[-1] + v)
best = None
for cuts in combinations(range(1, n), k - 1):
    bounds = (0,) + cuts + (n,)
    largest = max(pre[bounds[i + 1]] - pre[bounds[i]] for i in range(k))
    lengths = tuple(bounds[i + 1] - bounds[i] for i in range(k))
    key = (largest, tuple(-x for x in lengths))
    if best is None or key < best[0]:
        best = (key, bounds)
largest = best[0][0]
bounds = best[1]
print(largest)
print(" ".join(str(bounds[i] + 1) for i in range(k)))
