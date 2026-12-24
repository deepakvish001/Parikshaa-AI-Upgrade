import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == 1:
    for i in range(q):
        if i % 2 == 0:
            print("B", n if i == 0 else 1)
        else:
            print("L", n, 1)
else:
    for i in range(q):
        if i == 0 or rng.random() < 0.6:
            print("B", rng.randint(1, max(1, n // (4 if n < 100 else 500))))
        else:
            k = rng.randint(1, max(1, n // (3 if n < 100 else 300)))
            print("L", rng.randint(1, n - k + 1), k)
