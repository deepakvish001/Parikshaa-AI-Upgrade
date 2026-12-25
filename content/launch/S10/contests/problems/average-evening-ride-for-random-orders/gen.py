import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, k, kind, W = A
up = []
if kind == "path":
    up = [i - 1 for i in range(2, n + 1)]
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "binary":
    up = [i // 2 for i in range(2, n + 1)]
elif kind == "deep":
    up = [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
elif kind == "broom":
    half = max(1, n // 2)
    up = [i - 1 if i <= half else half for i in range(2, n + 1)]
elif kind == "spider":
    legs = max(2, int(n**0.5))
    up = [max(1, i - legs) for i in range(2, n + 1)]
elif kind == "backwards":
    half = n // 2 + 1
    up = [i - 1 if i <= half else 1 for i in range(2, n + 1)]
else:
    up = [rng.randint(1, i - 1) for i in range(2, n + 1)]
print(n, k)
for i, p in enumerate(up):
    if kind == "backwards":
        w = W if i + 2 <= n // 2 + 1 else 1 + rng.randrange(max(1, W // 2))
    elif kind in ("heavy", "path"):
        w = W - rng.randint(0, min(2, W - 1))
    elif kind == "unit":
        w = 1
    else:
        w = rng.randint(1, W)
    print(p, w)
