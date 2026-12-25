import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, v, kind = A[1], A[2], A[3]
n = rng.randint(1, top)
a, b, p, q, r, s = [rng.randint(0, v) for _ in range(6)]
if kind == "nodate":
    r = 0
elif kind == "onlydate":
    p, q = 0, 0
elif kind == "max":
    n, a, b, p, q, r, s = top, v, v, v, v, v, v
elif kind == "far":
    n = top - rng.randint(0, 5)
elif kind == "early":
    n = rng.randint(1, min(3, top))
elif kind == "ones":
    a, b, p, q, r, s = [rng.randint(0, 1) for _ in range(6)]
elif kind == "datefar":
    n, p, q = top, 1, 0
print(n, a, b, p, q, r, s)
