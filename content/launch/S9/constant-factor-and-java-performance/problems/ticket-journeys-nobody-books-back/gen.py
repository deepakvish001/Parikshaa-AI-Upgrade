import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
rows = []
if kind == "small":
    k = rng.randint(2, 6)
    for _ in range(n):
        rows.append(tuple(rng.sample(range(1, k + 1), 2)))
elif kind == "wide":
    pool = [rng.randint(1, 10**9) for _ in range(max(2, n // 3))] + [1, 10**9]
    for _ in range(n):
        a, b = rng.sample(pool, 2)
        if a == b:
            b = a % 10**9 + 1
        rows.append((a, b))
        if rng.random() < 0.3 and len(rows) < n:
            rows.append((b, a))
elif kind == "shift":
    while len(rows) < n:
        a = rng.randint(1, 5000)
        low = rng.randint(1, 65535)
        high = low | (a & 65535)
        if high != low and a != low and a != high:
            rows.append((a, low))
            rows.append((high, a))
    rows = rows[:n]
    rng.shuffle(rows)
elif kind == "lonely":
    for i in range(n):
        rows.append((10**9 - i, 10**9 - 50000 - i))
elif kind == "allback":
    for i in range(n // 2):
        rows.append((10**9 - i, i + 1))
    rows += [(b, a) for a, b in rows]
    rng.shuffle(rows)
elif kind == "one":
    rows = [(10**9, 1) if i % 2 else (1, 10**9) for i in range(n)]
elif kind == "same":
    rows = [(123456789, 987654321)] * n
rows = rows[:n]
print(len(rows))
for a, b in rows:
    print(a, b)
