import sys
from itertools import combinations_with_replacement

# Brute force: try every non-decreasing list of r coins for every possible length r,
# keep the lists that add up to k, and sort them (tuples sort in dictionary order).
data = sys.stdin.read().split()
m, k = int(data[0]), int(data[1])
coins = sorted(int(x) for x in data[2:2 + m])
found = []
for r in range(1, k // coins[0] + 1):
    for combo in combinations_with_replacement(coins, r):
        if sum(combo) == k:
            found.append(combo)
found.sort()
out = [" ".join(map(str, c)) for c in found]
out.append(str(len(found)))
print("\n".join(out))
