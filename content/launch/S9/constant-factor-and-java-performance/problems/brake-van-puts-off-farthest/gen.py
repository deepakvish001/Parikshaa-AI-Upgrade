import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
rows = []
if kind == "small":
    cap = rng.randint(1, 20)
    for i in range(1, n + 1):
        rows.append((rng.randint(1, 8), rng.randint(i + 1, i + 5)))
elif kind == "ties":
    cap = rng.randint(5, 25)
    for i in range(1, n + 1):
        rows.append((rng.randint(1, 8), n + rng.randint(1, 3)))
elif kind == "random":
    cap = rng.randint(1000, 3000000)
    for i in range(1, n + 1):
        rows.append((rng.randint(1, 10000), rng.randint(i + 1, 120000)))
elif kind == "roomy":
    cap = 10**9
    for i in range(1, n + 1):
        rows.append((10000, rng.randint(i + 1, 120000)))
elif kind == "full":
    cap = n // 2
    for i in range(1, n + 1):
        rows.append((1, rng.randint(100000, 120000)))
elif kind == "churn":
    cap = n // 2
    for i in range(1, n + 1):
        rows.append((1, 120000 - i % 7))
elif kind == "heavy":
    cap = n // 2
    for i in range(1, n + 1):
        rows.append((1, 110000) if i <= n // 2 else ((10000 if i % 500 == 0 else 1), rng.randint(i + 1, 105000)))
elif kind == "none":
    cap = 1
    for i in range(1, n + 1):
        rows.append((rng.randint(2, 10000), 120000))
print(len(rows), cap)
for w, d in rows:
    print(w, d)
