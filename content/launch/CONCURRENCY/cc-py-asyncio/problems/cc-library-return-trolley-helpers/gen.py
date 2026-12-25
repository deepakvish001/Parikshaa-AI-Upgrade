import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

w, b, most, kind = A[1], A[2], A[3], A[4]
print(w, b)
for r in range(b):
    m = most if kind == "full" else rng.randint(0, most)
    if kind == "gaps" and r % 2 == 0:
        m = 0
    p = {"torn": 100, "clean": 0}.get(kind, 25)
    print(m, *[rng.randint(1, 1000) * (-1 if rng.randint(1, 100) <= p else 1) for _ in range(m)])
