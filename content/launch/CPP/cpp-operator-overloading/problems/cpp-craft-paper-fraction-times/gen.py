import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    hi = 1000 if kind in ("big", "edge") else 12
    if kind == "edge":
        a, b, c, d, k = [rng.choice([-1000, 1000]), rng.choice([1, 999, 1000]), rng.choice([-1000, 999, 1000]), rng.choice([1, 999, 1000]), rng.choice([-1000, 999, 1000])]
    else:
        a, c, k = [rng.randint(-hi, hi) for _ in range(3)]
        b, d = rng.randint(1, hi), rng.randint(1, hi)
    if kind == "zero":
        if rng.randint(0, 1):
            a = 0
        else:
            k = 0
    if kind == "neg":
        k = -abs(k) - 1
    print(a, b, c, d, k)
