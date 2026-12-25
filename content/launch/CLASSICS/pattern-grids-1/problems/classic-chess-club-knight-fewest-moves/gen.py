import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

lo, hi, kind = A[1], A[2], A[3]
x = rng.randrange(lo, hi + 1)
y = rng.randrange(lo, hi + 1)
if kind == "axis":
    y = 0
elif kind == "diag":
    y = x
elif kind == "double":
    y = 2 * x
elif kind == "near":
    y = x + rng.choice([-1, 1])
if kind != "double" and rng.randrange(2):
    x, y = y, x
if kind in ("axis", "diag", "double", "near", "signs"):
    x *= rng.choice([-1, 1])
    y *= rng.choice([-1, 1])
print(x, y)
