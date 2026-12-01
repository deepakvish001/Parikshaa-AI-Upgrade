import sys
from math import factorial

# Plainly correct for small n: build n! as a big integer and divide it by m while it divides.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for j in range(q):
    n, m = int(data[1 + 2 * j]), int(data[2 + 2 * j])
    f = factorial(n)
    k = 0
    while f % m == 0:
        f //= m
        k += 1
    out.append(k)
print("\n".join(map(str, out)))
