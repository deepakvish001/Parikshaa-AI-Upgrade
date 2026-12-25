import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, v, kind = A[1], A[2], A[3]
n = rng.randint(1, top)
a, b, p, q = [rng.randint(0, v) for _ in range(4)]
if kind == "max":
    n, a, b, p, q = top, v, v, v, v
elif kind == "far":
    n = top - rng.randint(0, 5)
elif kind == "early":
    n = rng.randint(1, min(4, top))
elif kind == "fib":
    a = b = p = q = 1
elif kind == "zerop":
    p = 0
elif kind == "zeroq":
    q = 0
elif kind == "ones":
    a, b, p, q = [rng.randint(0, 2) for _ in range(4)]
elif kind == "near":
    a, b, p, q = [1000000000 - rng.randint(0, 7) for _ in range(4)]
    n = top - rng.randint(0, 3)
print(n, a, b, p, q)
