import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(q):
    if kind == "long":
        print(1, 1, n)
        continue
    t = rng.choice([1, 2])
    a, b = rng.randint(1, n), rng.randint(1, n)
    if t == 1:
        if kind == "short":
            b = min(n, a + rng.randint(0, 3))
        a, b = min(a, b), max(a, b)
    print(t, a, b)
