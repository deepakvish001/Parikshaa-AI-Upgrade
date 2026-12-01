import sys
from itertools import combinations

# Brute force: try every team of exactly k halwais; the cost is rent * (latest arrival) + (sum of fees).
# C(n, k) teams: fine for the small tests (n <= 10), hopeless for big ones.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k, rent = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    hs = []
    for _ in range(n):
        hs.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    best = None
    for team in combinations(hs, k):
        cost = rent * max(a for a, c in team) + sum(c for a, c in team)
        if best is None or cost < best:
            best = cost
    out.append(str(best))
print("\n".join(out))
