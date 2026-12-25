import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, k, m, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    size = k if kind in ("full", "repeat", "zero") else rng.randint(1, k)
    coaches = [rng.randint(1, size) for _ in range(m)]
    if kind == "full":
        order = list(range(1, size + 1))
        rng.shuffle(order)
        coaches = (order + coaches)[:m]
    if kind == "repeat":
        coaches = [1 if i % 2 == 0 else rng.randint(1, size) for i in range(m)]
    if kind == "short" and size > 1:
        coaches = [rng.randint(1, size - 1) for _ in range(m)]
    print(size, len(coaches))
    for c in coaches:
        print(c, 0 if kind == "zero" else rng.randint(0, 1000))
