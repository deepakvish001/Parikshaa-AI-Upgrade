import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

B, L, k, c, t, kind = A[1], A[2], A[3], A[4], A[5], A[6]
if kind == "any":
    B = rng.randint(2, B)
    k = rng.randint(1, k)
    c = rng.randrange(k)
    t = rng.randint(0, t)
elif kind == "carry":
    c = rng.randrange(k)
print(B, L, k, c, t)
