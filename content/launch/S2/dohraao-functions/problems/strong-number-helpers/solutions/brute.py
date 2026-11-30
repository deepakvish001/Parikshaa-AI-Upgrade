import math
import sys

# Brute force: go over the digits as text and use the library factorial.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    s = data[k]
    out.append("YES" if sum(math.factorial(int(c)) for c in s) == int(s) else "NO")
print("\n".join(out))
