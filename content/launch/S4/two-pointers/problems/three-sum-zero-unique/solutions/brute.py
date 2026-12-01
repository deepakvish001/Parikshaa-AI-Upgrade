import sys
from itertools import combinations

# Plainly correct: try every 3 days i < j < k, keep each zero-sum triplet as a sorted tuple in
# a set (so equal triplets are kept once), then print the set in sorted order.
data = sys.stdin.read().split()
n = int(data[0])
d = [int(v) for v in data[1:1 + n]]
seen = set()
for a, b, c in combinations(d, 3):
    if a + b + c == 0:
        seen.add(tuple(sorted((a, b, c))))
lines = [str(len(seen))] + [f"{a} {b} {c}" for a, b, c in sorted(seen)]
print("\n".join(lines))
