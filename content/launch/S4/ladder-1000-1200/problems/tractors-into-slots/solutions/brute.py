import sys
from itertools import permutations

# Plainly correct for small n: try every way to give the n slots to the n tractors and keep
# the cheapest. n! orders, so only for the small test groups.
data = sys.stdin.read().split()
n = int(data[0])
x = [int(v) for v in data[1:1 + n]]
best = None
for order in permutations(range(1, n + 1)):
    cost = sum(abs(x[i] - order[i]) for i in range(n))
    if best is None or cost < best:
        best = cost
print(best)
