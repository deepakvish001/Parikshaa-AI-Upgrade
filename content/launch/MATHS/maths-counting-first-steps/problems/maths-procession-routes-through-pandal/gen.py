import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, kind = A[1], A[2]
if kind == "max":
    h = w = top
    p, q = rng.randint(0, h), rng.randint(0, w)
    if A[0] % 2 == 0:
        p, q = h // 2, w // 2
else:
    h, w = rng.randint(1, top), rng.randint(1, top)
    p, q = rng.randint(0, h), rng.randint(0, w)
    if kind == "corner":
        p, q = rng.choice([(0, 0), (h, w), (0, w), (h, 0)])
    elif kind == "thin":
        h = 1
        p = rng.randint(0, 1)
print(h, w, p, q)
