import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, q, kind = A[0], A[1], A[2], A[3]
top = 20 if n <= 10 else 1000000
print(n, q)
print(*[rng.randint(0, top) for _ in range(n)])
for t in range(q):
    r = rng.random()
    i = rng.randint(1, n)
    if kind == "same":
        i = 1
    if kind == "swaps":
        op = 1
    elif kind == "copies":
        op = 3 if r < 0.5 else (2 if r < 0.8 else 1)
    else:
        op = 1 if r < 0.45 else (2 if r < 0.8 else 3)
    if op == 1:
        j = i if rng.random() < 0.25 else rng.randint(1, n)
        print(1, i, j)
    elif op == 2:
        print(2, i, rng.randint(-top, top))
    else:
        print(3, i)
