import sys
from math import gcd

# Plainly correct: for every i, take the gcd of all the other numbers again from scratch.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
res = []
for i in range(n):
    g = 0
    for j in range(n):
        if j != i:
            g = gcd(g, a[j])
    res.append(g)
best = max(res)
print(" ".join(map(str, res)))
print(res.index(best) + 1, best)
