import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, v, kind = A[1], A[2], A[3]
n = rng.randint(1, top)
c = [rng.randint(0, v) for _ in range(3)]
if kind == "max":
    n, c = top, [v, v, v]
elif kind == "far":
    n = top - rng.randint(0, 5)
elif kind == "early":
    n = rng.randint(1, min(4, top))
elif kind == "onezero":
    c[rng.randrange(3)] = 0
elif kind == "twozero":
    keep = rng.randrange(3)
    c = [x if i == keep else 0 for i, x in enumerate(c)]
elif kind == "ones":
    c = [1, 1, 1]
print(n, *c)
