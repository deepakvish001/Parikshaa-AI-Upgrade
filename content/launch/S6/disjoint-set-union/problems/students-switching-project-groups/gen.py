import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(q):
    if kind == "chain":
        if i < q // 2:
            print(1, 1, rng.randint(1, n))
        else:
            print(4, rng.randint(1, n))
        continue
    t = 4 if i == q - 1 else rng.choice([1, 1, 1, 2, 2, 3, 4, 4])
    if t <= 2:
        print(t, rng.randint(1, n), rng.randint(1, n))
    else:
        print(t, rng.randint(1, n))
