import sys
from itertools import combinations

# Plainly correct: try every bundle of k packets and keep the largest AND.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = 0
for pick in combinations(a, k):
    g = pick[0]
    for v in pick:
        g &= v
    best = max(best, g)
print(best)
