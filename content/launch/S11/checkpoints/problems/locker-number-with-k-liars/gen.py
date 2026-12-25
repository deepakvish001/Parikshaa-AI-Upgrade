import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, top = A[1], A[2], A[3]
rows = []
if kind == "points":
    for _ in range(n):
        rows.append((3, rng.randint(1, min(top, max(1, n // 2)))))
    k = rng.randint(0, 2)
elif kind == "nested":
    for i in range(n):
        if i % 2 == 0:
            rows.append((1, rng.randint(1, top // 2 + 1)))
        else:
            rows.append((2, rng.randint(top // 2 + 1, top)))
    k = rng.choice([0, 1, n // 4, n // 2])
elif kind == "cross":
    half = top // 2 + 1
    for i in range(n):
        if i % 2 == 0:
            rows.append((1, rng.randint(half, top)))
        else:
            rows.append((2, rng.randint(1, half)))
    k = n // 2
elif kind == "same":
    x = rng.randint(1, top)
    rows = [(rng.randint(1, 3), x) for _ in range(n)]
    k = rng.randint(0, n)
elif kind == "ends":
    rows = [(rng.randint(1, 3), rng.choice([1, top])) for _ in range(n)]
    k = rng.randint(0, n)
else:
    rows = [(rng.randint(1, 3), rng.randint(1, top)) for _ in range(n)]
    pick = rng.randint(1, top)
    k = sum(1 for t, x in rows if (t == 1 and pick < x) or (t == 2 and pick > x) or (t == 3 and pick == x))
    if kind == "impossible":
        k = n
print(top, n, min(k, n))
for t, x in rows:
    print(t, x)
