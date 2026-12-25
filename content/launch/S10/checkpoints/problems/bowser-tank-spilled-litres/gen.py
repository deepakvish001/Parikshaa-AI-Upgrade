import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10**6
if kind == "small":
    C = rng.randint(1, 10)
    step = lambda: rng.randint(-C - 2, C + 2)
elif kind == "tight":
    C = rng.randint(1, 3)
    step = lambda: rng.randint(-4, 4)
elif kind == "roomy":
    C = rng.randint(30, 60)
    step = lambda: rng.randint(-9, 9)
elif kind == "flood":
    C = rng.randint(1, 20)
    step = lambda: rng.randint(top - 5, top)
elif kind == "mid":
    C = rng.randint(top // 2, top)
    step = lambda: rng.randint(-C, C) // rng.choice((1, 3, 10))
elif kind == "drift":
    C = top
    step = lambda: rng.randint(-200, 260)
else:
    C = top
    step = lambda: rng.randint(-top, top)
print(n, q, C)
print(*[step() for _ in range(n)])
for k in range(q):
    if k == q - 1 or rng.random() < (0.9 if kind == "flood" else 0.65):
        if kind in ("flood", "drift", "wide") and rng.random() < 0.8:
            l, r = rng.randint(1, max(1, n // 100)), rng.randint(n - n // 100, n)
        else:
            l = rng.randint(1, n)
            r = rng.randint(l, n)
        x = rng.choice((0, C, rng.randint(0, C)))
        print(2, l, max(l, r), x)
    else:
        print(1, rng.randint(1, n), step())
