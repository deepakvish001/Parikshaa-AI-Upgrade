import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    m = 10 if kind == "full" else rng.randint(1, 6)
    if kind == "wickets":
        b = [-1] * m
    elif kind == "sixes":
        b = [6] * m
    elif kind == "dots":
        b = [0] * m
    else:
        b = [rng.randint(-1, 6) for _ in range(m)]
    print(m, *b)
