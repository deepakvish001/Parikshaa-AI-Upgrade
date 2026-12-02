import sys
from math import isqrt

data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(1, q + 1):
    n = int(data[i])
    s = isqrt(n)
    half = sum(n // k for k in range(1, s + 1))
    # Bug: thinks only the pairs (k, k) are counted twice, so it removes s, not s * s.
    out.append(2 * half - s)
print("\n".join(map(str, out)))
