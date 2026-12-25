import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
r, c, x = rng.randint(1, n), rng.randint(1, m), rng.randint(1, n * m)
if kind == "corner":
    r, c = rng.choice([1, n]), rng.choice([1, m])
elif kind == "small":
    x = 1
elif kind == "large":
    x = n * m
elif kind == "middle":
    x = n * m // 2 + rng.randint(0, 1)
print(n, m, r, c, x)
