import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
top = 2000000000
if kind == "huge":
    a, b = top, top - rng.randint(0, 5)
    pool = [top, top - 1, top // 2 + 1, 1, 2, -top, 1500000000]
else:
    a, b = rng.randint(1, 9), rng.randint(1, 9)
    pool = list(range(-3, 11))
print(a, b, q)
for _ in range(q):
    t = 1 if kind == "fill" else rng.randint(1, 2)
    w = 1 if kind == "one" else rng.randint(1, 2)
    print(t, w, rng.choice(pool))
