import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = n * (n + 1) // 2
if kind == "min":
    total = n
elif kind == "max":
    total = top
elif kind == "below":
    total = n - 1
elif kind == "above":
    total = top + 1
elif kind == "nearmax":
    total = max(n, top - rng.randint(1, 3))
elif kind == "edge":
    z = rng.randint(1, max(1, n // 2))
    total = max(n, min(top, (n - z) * (n - z - 1) // 2 + n + rng.randint(-1, 1)))
elif kind == "any":
    total = rng.randint(0, top + 2)
else:
    total = rng.randint(n, top)
print(n, total)
