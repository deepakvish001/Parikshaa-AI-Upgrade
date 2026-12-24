import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(q):
    if kind == "chain" and i < q - 200 and i + 2 <= n:
        print(1, i + 2, i + 1)
        continue
    t = 2 if i == q - 1 or kind == "chain" else rng.choice([1, 1, 2, 3])
    if t == 1:
        print(1, rng.randint(1, n), rng.randint(1, n))
    else:
        print(t, rng.randint(1, n))
