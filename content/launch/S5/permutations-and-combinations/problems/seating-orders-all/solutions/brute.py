import sys
from itertools import permutations

# Brute force: itertools.permutations gives the orders of the positions 0 .. n - 1 in dictionary
# order of those positions, which is exactly "try the guests in input order".
data = sys.stdin.read().split()
n = int(data[0])
names = data[1:1 + n]
out = [" ".join(p) for p in permutations(names)]
out.append(str(len(out)))
print("\n".join(out))
