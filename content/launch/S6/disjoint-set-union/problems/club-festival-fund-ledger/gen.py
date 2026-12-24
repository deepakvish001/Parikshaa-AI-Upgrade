import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(q):
    if kind == "chain":
        if i < q - 200 and i + 2 <= n:
            print(1, i + 1, i + 2)
        else:
            print(3, rng.randint(1, n), 1)
    elif kind == "rich":
        if i == q - 1:
            print(3, 1, 1)
        elif i % 2 == 0:
            print(2, rng.randint(1, n), 10**9)
        else:
            print(1, 1, rng.randint(1, n))
    else:
        t = 3 if i == q - 1 else rng.choice([1, 2, 2, 3])
        if t == 1:
            print(1, rng.randint(1, n), rng.randint(1, n))
        else:
            print(t, rng.randint(1, n), rng.randint(1, 20))
