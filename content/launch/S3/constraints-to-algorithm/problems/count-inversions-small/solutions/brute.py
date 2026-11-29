import sys
from itertools import combinations

# Plainly correct: list every pair of positions i < j and test it.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(sum(1 for i, j in combinations(range(n), 2) if a[i] > a[j]))
