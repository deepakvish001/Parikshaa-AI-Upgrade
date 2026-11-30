import sys
from itertools import combinations

# Brute force: itertools.combinations gives the k-subsets of 1 .. n in dictionary order,
# each with its numbers in increasing order.
n, k = map(int, sys.stdin.read().split()[:2])
out = [" ".join(map(str, c)) for c in combinations(range(1, n + 1), k)]
out.append(str(len(out)))
print("\n".join(out))
