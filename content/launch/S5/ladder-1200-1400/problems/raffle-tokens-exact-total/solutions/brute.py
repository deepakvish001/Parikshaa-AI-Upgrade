import sys
from itertools import combinations

# All k-subsets of 1..n in dictionary order (itertools gives them in that order), keep the ones
# with the right total, stop after m. Only for small n.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n, k, s, m = (int(x) for x in data[1 + 4 * q:5 + 4 * q])
    ways = []
    for c in combinations(range(1, n + 1), k):
        if sum(c) == s:
            ways.append(c)
            if len(ways) == m:
                break
    out.append(str(len(ways)))
    for w in ways:
        out.append(" ".join(map(str, w)))
print("\n".join(out))
