import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(q):
    if kind == "chain":
        if i < q - 100 and i + 2 <= n:
            print(1, i + 1, i + 2)
        else:
            print(2, 1, rng.randint(1, n))
    else:
        t = 2 if i == q - 1 else rng.choice([1, 2])
        print(t, rng.randint(1, n), rng.randint(1, n))
