import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, total, kind = A[1], A[2], A[3]
print(q)
for i in range(q):
    n = total // q
    a, b = rng.randint(1, 4), rng.randint(1, 4)
    if kind == "single":
        a, b = 1, 1
        x = n // 2
    elif kind == "big":
        a, b = rng.randint(50, 100), rng.randint(50, 100)
        x = rng.randint(1, n)
    elif kind == "nodhol":
        x = 0
    elif kind == "notasha":
        x = n
    elif kind == "lopsided":
        x = rng.randint(0, 2) if i % 2 else n - rng.randint(0, 2)
    else:
        x = rng.randint(0, n)
    print(a, b, x, n - x)
