import sys
from itertools import permutations

# Plainly correct for small n: try every way to give the n routes to the n drivers and keep
# the smallest total.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
b = [int(x) for x in data[1 + n:1 + 2 * n]]
print(min(sum(a[i] * p[i] for i in range(n)) for p in permutations(b)))
