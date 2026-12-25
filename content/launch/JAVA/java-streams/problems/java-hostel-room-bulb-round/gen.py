import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
M = 1000000
print(q)
for i in range(q):
    if kind == "big":
        a, b, k = rng.randint(1, 5), M - rng.randint(0, 5), rng.choice([1, 2, 3])
    elif kind == "wide":
        a, b = sorted([rng.randint(1, M), rng.randint(1, M)])
        k = rng.randint(1, 50)
    elif kind == "none":
        a = rng.randint(1, 100)
        b = a + rng.randint(0, 20)
        k = b + rng.randint(1, 30)
    elif kind == "ends":
        k = rng.randint(2, 9)
        a = k * rng.randint(1, 20)
        b = a + k * rng.randint(0, 10)
    else:
        a = rng.randint(1, 30)
        b = a + rng.randint(0, 30)
        k = rng.randint(1, 12)
    print(a, b, k)
