import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, q, kind = A[0], A[1], A[2], A[3]
small = n <= 10
def days():
    return rng.randint(1, 6) if small else rng.choice([rng.randint(1, 50), 10**9])
print(n, q)
for t in range(q):
    r = rng.random()
    if t == 0 or (kind == "full" and t % 50 == 0):
        op = 1
    elif kind == "water":
        op = 2 if r < 0.8 else (4 if r < 0.9 else 1)
    else:
        op = 1 if r < 0.25 else (2 if r < 0.65 else (3 if r < 0.82 else 4))
    if op == 1:
        a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
        if kind == "full" or t == 0:
            a, b = 1, n
        print(1, a, b, days())
    elif op == 2:
        print(2, rng.randint(1, n), rng.randint(1, 4) if small else rng.choice([rng.randint(1, 30), 10**9 if rng.random() < 0.2 else 7]))
    elif op == 3:
        print(3, rng.randint(1, n), rng.randint(1, n))
    else:
        print(4)
