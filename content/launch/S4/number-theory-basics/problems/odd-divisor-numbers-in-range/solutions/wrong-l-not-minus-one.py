import sys
from math import isqrt

# Mistake: isqrt(r) - isqrt(l) counts the squares in (l, r], not [l, r]. When l itself is a
# perfect square it is left out: for l = 4, r = 9 it prints 1 instead of 2.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    l, r = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    out.append(isqrt(r) - isqrt(l))
print("\n".join(map(str, out)))
