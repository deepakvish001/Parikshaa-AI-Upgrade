import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
k = 1
if kind == "small":
    for _ in range(n):
        s = rng.randint(0, 20)
        rows.append((rng.randint(1, 4), s, s + rng.randint(1, 8)))
    k = rng.randint(1, min(n, 3))
elif kind == "touch":
    for _ in range(n):
        s = 3 * rng.randint(0, 8)
        rows.append((rng.randint(1, 5), s, s + 3 * rng.randint(1, 2)))
    k = rng.randint(1, min(n, 3))
elif kind == "one":
    for _ in range(n):
        s = rng.randint(0, 30)
        rows.append((7, s, s + rng.randint(1, 10)))
    k = rng.randint(1, min(n, 2))
elif kind == "long":
    for _ in range(n):
        s = rng.randint(0, 10**9 - 10**6)
        rows.append((rng.randint(1, n), s, rng.randint(s + 1, 10**9)))
    k = rng.randint(1, max(1, n // 3))
elif kind == "few":
    for i in range(n):
        s = rng.randint(0, 10**9 - 10**5)
        rows.append((rng.randint(1, 20), s, s + rng.randint(1, 10**5)))
    k = min(n, 2)
elif kind == "chain":
    step = 10**9 // (n + 1)
    for i in range(n):
        rows.append((i % 2 + 1, i * step, (i + 1) * step))
    rng.shuffle(rows)
elif kind == "full":
    for i in range(n):
        rows.append((10**9 - i, 0, 10**9))
    k = n
else:
    for i in range(n):
        rows.append((1 if i % 2 else 2, i, 10**9 - i))
    k = min(n, 2)
print(n, k)
for row in rows:
    print(*row)
