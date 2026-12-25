import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = q > 100
if kind == "tiny":
    r, g, y, c = (1, 1, 1, 1)
elif big:
    r, g, y, c = [rng.randint(1, 10 ** 9) for _ in range(4)]
    c = rng.randint(1, g)
else:
    r, g, y, c = rng.randint(1, 6), rng.randint(1, 8), rng.randint(1, 4), rng.randint(1, 5)
if kind == "anti":
    r, g, y, c = 1, 2, 1, 1
print(r, g, y, c, q)
top = 10 ** 12 if big else 3 * (r + g + y)
for i in range(q):
    op = rng.choice([1, 1, 1, 1, 2, 2, 3, 4])
    if kind == "calm":
        op = rng.choice([1, 2])
    if kind == "broken":
        op = rng.choice([1, 3, 3, 4, 2])
    if kind == "anti":
        op = 2 if i % 10 == 5 else 1
    if op == 1:
        if kind == "exact":
            t = rng.choice([r, g, y, r + g, r + g + y])
        elif kind == "anti":
            t = top - rng.randint(0, 1000)
        else:
            t = rng.randint(1, top)
        print(1, t)
    else:
        print(op)
