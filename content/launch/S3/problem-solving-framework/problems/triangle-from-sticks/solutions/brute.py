import sys
from itertools import combinations

# Plainly correct: try every 3 rods. Keep the triangle whose longest side is longest, then whose
# middle side is longest, then whose shortest side is longest.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
best = None
for t in combinations(a, 3):
    x, y, z = sorted(t)
    if x + y > z and (best is None or (z, y, x) > (best[2], best[1], best[0])):
        best = (x, y, z)
print("NO" if best is None else f"YES\n{best[0]} {best[1]} {best[2]}")
