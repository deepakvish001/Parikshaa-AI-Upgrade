import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
big = 0
for i in range(q):
    if kind == "store":
        t = 5 if i < 30000 else (2 if i < 38000 else 6)
    elif kind == "mix":
        t = rng.randint(1, 6)
    elif kind == "copies":
        t = rng.choice([3, 3, 3, 6, 5])
    elif kind == "temps":
        t = rng.choice([2, 2, 1, 6])
    elif kind == "pairs":
        t = rng.choice([4, 4, 6])
    else:
        t = rng.choice([5, 6])
    if t <= 4:
        big += 1
        if big > 12000:
            t = 6
    x = rng.randint(1, 3 if q < 30 else 999)
    if t == 6:
        print(6)
    elif t == 4:
        print(4, x, rng.randint(1, 999))
    else:
        print(t, x)
