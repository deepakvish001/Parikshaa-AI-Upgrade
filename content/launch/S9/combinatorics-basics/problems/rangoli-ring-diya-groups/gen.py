import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
rows = []
for _ in range(t):
    if kind == "small":
        n = rng.randint(1, 11)
        m = rng.randint(0, n)
        b = rng.randint(0, min(n, min(m, n - m) + 1))
    elif kind == "ends":
        n = rng.randint(1, 11)
        m = rng.choice([0, n, 1 if n else 0, n - 1])
        b = rng.choice([0, 1, min(2, n)])
    elif kind == "half":
        n = rng.randint(1, 6) * 2
        m = n // 2
        b = rng.randint(0, n // 2)
    elif kind == "big":
        n = rng.randint(10**5, 10**6)
        m = rng.randint(1, n - 1)
        b = rng.randint(1, min(m, n - m))
    elif kind == "max":
        n = 10**6
        m = rng.randint(400000, 600000)
        b = rng.randint(1, 400000)
    elif kind == "edge":
        n = rng.choice([10**6, 999999])
        m = rng.choice([0, 1, n - 1, n, n // 2])
        b = rng.choice([0, 1, 2, n // 2, n])
    else:
        n = rng.randint(1, 10**6)
        m = rng.randint(0, n)
        b = rng.randint(0, min(m, n - m) + 1)
        b = min(b, n)
    rows.append((n, m, b))
print(t)
for row in rows:
    print(*row)
