import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
p1, p2 = rng.randint(-5, 5), rng.randint(-5, 5)
hi = 8
if kind in ("big", "far", "fill"):
    hi = 100000
    p1, p2 = rng.randint(-hi, hi), rng.randint(-hi, hi)
if kind == "far":
    p1, p2 = -100000, 100000
if kind == "mirror":
    p1, p2 = 0, 3
print(p1, p2, q)
for i in range(q):
    op = rng.choice([1, 1, 2])
    if kind == "fill":
        op = 1 if i < q // 2 else 2
    if kind == "empty":
        op = rng.choice([1, 2, 2])
    if i == q - 1:
        op = 2
    s = 2 if kind == "second" else rng.randint(1, 2)
    if op == 1:
        x = rng.randint(-hi, hi)
        if kind == "mirror":
            x = (p1 if s == 1 else p2) + rng.choice([-2, -1, 1, 2])
        print(1, s, x)
    else:
        print(2, s)
