import sys
from itertools import combinations

# Tries every way to keep exactly one copy of each letter (positions in order) and takes the smallest.
data = sys.stdin.read().split()
t = int(data[0])
for q in range(t):
    s = data[1 + q]
    k = len(set(s))
    best = None
    for pos in combinations(range(len(s)), k):
        w = "".join(s[p] for p in pos)
        if len(set(w)) == k and (best is None or w < best):
            best = w
    print(best)
