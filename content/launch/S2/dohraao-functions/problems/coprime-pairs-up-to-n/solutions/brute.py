import sys
from math import gcd

# Brute force: try every pair i < j and test it with gcd. Only for small n.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    count = 0
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            if gcd(i, j) == 1:
                count += 1
    out.append(str(count))
print("\n".join(out))
