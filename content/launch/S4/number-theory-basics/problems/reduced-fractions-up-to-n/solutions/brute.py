import sys
from math import gcd

# Plainly correct: for every b from 2 to the largest n, count the a < b with gcd(a, b) = 1,
# then add up. O(N^2) gcds, fine for the small tests only.
data = sys.stdin.read().split()
q = int(data[0])
ns = [int(t) for t in data[1:1 + q]]
N = max(ns)
total = [0] * (N + 1)
for b in range(2, N + 1):
    total[b] = total[b - 1] + sum(1 for a in range(1, b) if gcd(a, b) == 1)
print("\n".join(str(total[n]) for n in ns))
