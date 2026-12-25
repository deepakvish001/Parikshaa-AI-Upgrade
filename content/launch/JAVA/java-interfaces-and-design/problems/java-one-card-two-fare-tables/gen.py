import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = 1000 if q > 100 else 6
if kind == "tie":
    mb, mk = rng.randint(0, 5), rng.randint(0, 5)
    bb, bk = mb, mk
elif kind == "cross":
    mb, mk, bb, bk = big, 1, 0, max(2, big // 3)
elif kind == "free":
    mb, mk, bb, bk = 0, 0, rng.randint(0, 5), rng.randint(0, 5)
elif kind == "max":
    mb, mk, bb, bk = 1000, 1000, 1000, 1000
else:
    mb, mk, bb, bk = [rng.randint(0, big) for _ in range(4)]
print(mb, mk, bb, bk, q)
for i in range(q):
    if kind == "max":
        op = 2 if i % 3 == 2 else 1
    else:
        op = rng.choice([1, 1, 2, 3])
    if op == 2:
        print(2)
    else:
        print(op, big if kind == "max" else rng.randint(1, big))
