import sys
from math import gcd

# Try every pair i < j in order and keep the first pair with a strictly larger gcd.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = (0, 0, 0)
for i in range(n):
    for j in range(i + 1, n):
        g = gcd(a[i], a[j])
        if g > best[0]:
            best = (g, i + 1, j + 1)
print(*best)
