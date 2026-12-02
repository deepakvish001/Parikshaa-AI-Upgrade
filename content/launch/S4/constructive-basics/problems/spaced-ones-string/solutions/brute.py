import sys
from itertools import combinations

# Exhaustive search: try every set of k slots in dictionary order and take the first one with
# no 2 slots side by side; if no set works, print -1. Only for small n.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(1, t + 1):
    n, k = int(data[2 * c - 1]), int(data[2 * c])
    found = None
    for pos in combinations(range(n), k):
        if all(pos[i + 1] - pos[i] >= 2 for i in range(k - 1)):
            found = pos
            break
    if found is None:
        out.append("-1")
    else:
        row = ["0"] * n
        for p in found:
            row[p] = "1"
        out.append("".join(row))
print("\n".join(out))
