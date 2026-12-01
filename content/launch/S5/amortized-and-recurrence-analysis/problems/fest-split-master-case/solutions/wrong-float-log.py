import math
import sys

# Bug: compares log(a) / log(b) with d in floating point. log(125) / log(5) is 3.0000000000000004,
# so a = b^d is often not seen as equal.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    a, b, d = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
    x = math.log(a) / math.log(b)
    out.append("EVEN" if x == d else ("ROOT" if x < d else "LEAVES"))
print("\n".join(out))
