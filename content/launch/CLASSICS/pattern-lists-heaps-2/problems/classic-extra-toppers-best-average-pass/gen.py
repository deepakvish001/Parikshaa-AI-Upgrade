import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
top = A[4] if len(A) > 4 else 10
print(n, m)
base_t = rng.randint(1, top)
base = (rng.randint(0, base_t), base_t)
for i in range(n):
    t = rng.randint(1, top)
    p = rng.randint(0, t)
    if kind == "equal":
        p, t = base
    elif kind == "full":
        p = t if i else rng.randint(0, t)
    elif kind == "zero":
        p = 0
    elif kind == "weakbig":
        if i % 2:
            t = top
            p = rng.randint(0, top // 10)
        else:
            t = rng.randint(1, 3)
            p = rng.randint(0, t)
    elif kind == "near":
        t = top - rng.randint(0, 3)
        p = t - rng.randint(0, min(3, t))
    print(p, t)
