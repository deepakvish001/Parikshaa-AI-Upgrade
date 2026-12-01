import sys
from itertools import combinations

# Brute force: try every way to keep len(s) - k digits and take the smallest number.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    s = data[1 + 2 * q]
    k = int(data[2 + 2 * q])
    best = None
    for keep in combinations(range(len(s)), len(s) - k):
        v = int("".join(s[i] for i in keep)) if keep else 0
        if best is None or v < best:
            best = v
    out.append(str(best))
print("\n".join(out))
