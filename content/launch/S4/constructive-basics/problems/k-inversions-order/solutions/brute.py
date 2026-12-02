import sys
from itertools import permutations

# Plainly correct for small n: try every order of 1..n (in sorted order of the lines),
# count the out-of-order pairs of each one, and print the first one with exactly k.
# If no order has k pairs, print -1.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(t):
    n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
    found = None
    if k <= n * (n - 1) // 2:  # skip the search when even the reversed line is too few
        for p in permutations(range(1, n + 1)):
            inv = sum(1 for i in range(n) for j in range(i + 1, n) if p[i] > p[j])
            if inv == k:
                found = p
                break
    out.append("-1" if found is None else " ".join(map(str, found)))
print("\n".join(out))
