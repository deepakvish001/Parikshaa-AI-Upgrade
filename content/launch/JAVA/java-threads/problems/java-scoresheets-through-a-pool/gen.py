import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for i in range(t):
    m = 100 if kind == "full" else rng.randint(1, 6)
    b = [rng.randint(0, 6) for _ in range(m)]
    if kind == "first":
        b = [6] * 6 if i == 0 else [rng.randint(0, 1)]
    if (kind == "torn" and rng.random() < 0.4) or (kind == "alltorn") or (kind == "early" and i == min(1, t - 1)):
        b[rng.randrange(len(b))] = -1
    print(len(b), *b)
