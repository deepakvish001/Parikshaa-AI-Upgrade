import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, m = A[1], A[2], A[3]
print(n)
print(*[rng.randint(-1000, 1000) for _ in range(n)])
print(m)
for i in range(m):
    r = rng.randint(0, 3)
    if kind == "takes":
        r = 3
    if kind == "nothing" and i == 0:
        print("keep", 1, 0) if m == 1 else print("times", 0)
    elif kind == "nothing":
        print("keep", 2, 1)
    elif kind == "open" and r == 3:
        print("add", rng.randint(-10, 10))
    elif r == 0:
        print("add", rng.randint(-10, 10))
    elif r == 1:
        print("times", rng.randint(-3, 3))
    elif r == 2:
        d = rng.randint(1, 4)
        print("keep", d, rng.randint(0, d - 1))
    else:
        print("take", 0 if kind == "zero" and rng.randint(0, 1) else rng.randint(1, max(1, n)))
print(5000 if kind in ("open", "nothing") or rng.randint(0, 2) == 0 else rng.randint(0 if kind == "zero" else 1, max(1, n // 2)))
