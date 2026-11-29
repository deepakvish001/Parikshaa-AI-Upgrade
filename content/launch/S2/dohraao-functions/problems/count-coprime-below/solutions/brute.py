import sys
from math import gcd

# Brute force: test every k from 1 to n with gcd. Only for small n.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    count = 0
    for x in range(1, n + 1):
        if gcd(x, n) == 1:
            count += 1
    out.append(str(count))
print("\n".join(out))
