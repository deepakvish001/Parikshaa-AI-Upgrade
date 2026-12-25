import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n, d, q = rng.randint(1, A[2]), rng.randint(1, A[3]), rng.randint(1, A[4])
    rows = [(rng.randint(1, n), rng.randint(0, d)) for _ in range(q)]
elif kind == "busy":
    n, d, q = A[2], A[3], A[4]
    rows = [(rng.randint(1, n), 0 if rng.random() < 0.15 else rng.randint(1, d)) for _ in range(q)]
elif kind == "spread":
    n = d = q = 60000
    order = list(range(1, d + 1))
    rng.shuffle(order)
    rows = [(i + 1, order[i]) for i in range(q)]
elif kind == "fall":
    n = d = q = 60000
    half = q // 2
    rows = [(i + 1, d if i < half // 2 else d - 1) for i in range(half)]
    rows += [(rng.randint(1, half), 0 if rng.random() < 0.8 else rng.randint(1, d)) for _ in range(q - half)]
else:
    n, d, q = 40, 60000, 60000
    rows = [(rng.randint(1, n), rng.choice([1, 2, 3, d - 1, d, 0])) for _ in range(q)]
print(n, d, q)
for s, x in rows:
    print(s, x)
