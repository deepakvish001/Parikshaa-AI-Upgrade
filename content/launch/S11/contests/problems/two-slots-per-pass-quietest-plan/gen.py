import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
if kind in ("random", "tight", "nested", "same"):
    span = {"random": 6 * n, "tight": 3 * n, "nested": 5 * n, "same": 2 * n}[kind]
    d0 = rng.randint(1, 4)
    for i in range(n):
        d = rng.randint(1, 4)
        if kind == "nested" and i % 5 == 0:
            d = rng.randint(n, 2 * n)
        if kind == "same":
            d = d0
        high = rng.choice([4, 9, 10**9])
        rows.append((d, rng.randint(1, span), rng.randint(1, high), rng.randint(1, span), rng.randint(1, high)))
elif kind == "slots":
    for i in range(n):
        good = 20 * i + 1
        other = 20 * rng.randrange(n) + rng.randint(1, 12)
        pair = [(good, rng.randint(1, 1000)), (other, rng.randint(1, 1000))]
        rng.shuffle(pair)
        rows.append((10, pair[0][0], pair[0][1], pair[1][0], pair[1][1]))
elif kind in ("chain", "chainbad"):
    for i in range(n):
        rows.append((7, 10 * i + 1, 5, 10 * i + 6, 5))
    j = 0 if kind == "chain" else n - 1
    d, a, p, b, q = rows[j]
    rows[j] = (d, a, 5, b, 10**9) if kind == "chain" else (d, a, 10**9, b, 5)
    if kind == "chainbad" and n > 2:
        d, a, p, b, q = rows[0]
        rows[0] = (d, a, 900, b, 5)
elif kind == "heap":
    for i in range(n):
        rows.append((10, 100 + 20 * i, rng.randint(500, 10**6), 1, rng.randint(1, 400)))
elif kind == "full":
    for i in range(n):
        rows.append((10**9, rng.randint(1, 10**9), rng.randint(1, 10**9), rng.randint(1, 10**9), 10**9))
elif kind == "spoiled":
    for i in range(n):
        rows.append((10, 20 * i + 1, rng.randint(1, 100), 20 * i + 8, rng.randint(1, 100)))
    for k in range(3):
        rows[(n - 1) - k] = (10, 10**8, 1, 10**8 + 5, 1)
elif kind == "touch":
    for i in range(n):
        d = 5
        rows.append((d, d * rng.randrange(n) + 1, rng.randint(1, 9), d * rng.randrange(n) + 1, rng.randint(1, 9)))
else:
    for i in range(n):
        x = 100 * i + 1
        rows.append((30, x, rng.randint(1, 10**9), x + 30, rng.randint(1, 10**9)))
if kind not in ("chain", "chainbad") or rng.random() < 0.5:
    rng.shuffle(rows)
print(n)
for r in rows:
    print(*r)
