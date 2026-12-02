import sys
from math import isqrt

# Plainly correct: try every pair and test the product with an exact integer square root.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        p = a[i] * a[j]
        r = isqrt(p)
        if r * r == p:
            pairs += 1
print(pairs)
