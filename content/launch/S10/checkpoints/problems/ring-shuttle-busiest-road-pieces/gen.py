import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
rows = []
for j in range(m):
    if kind == "opposite":
        a = rng.randint(1, n)
        b = (a - 1 + n // 2) % n + 1
    elif kind == "wrap":
        k = max(1, n // 5)
        a = rng.randint(n - k + 1, n)
        b = rng.randint(1, k)
    elif kind == "same":
        a, b = 1, 1 + max(1, n // 3)
    elif kind == "steps":
        a = rng.randint(1, n)
        b = a % n + 1
        if rng.random() < 0.5:
            a, b = b, a
    elif kind == "spread":
        a = (j * max(1, n // m)) % n + 1
        b = a % n + 1
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
    while a == b:
        b = rng.randint(1, n)
    rows.append((a, b))
print(n, m)
for a, b in rows:
    print(a, b)
