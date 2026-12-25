import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
rows = [[] for _ in range(m + 1)]
for j in range(2, m + 1):
    if kind == "deep":
        parent = j - 1
    elif kind == "wide":
        parent = 1
    else:
        parent = rng.randint(1, j - 1)
    rows[parent].append(-j)
books = min(2 * m, 60000 - (m - 1))
if kind == "empty":
    books = 1
for _ in range(books):
    i = m if kind in ("empty", "deep") else rng.randint(1, m)
    rows[i].insert(rng.randint(0, min(len(rows[i]), 5)), rng.randint(1, 10**6 if m > 100 else 99))
print(m, q)
for i in range(1, m + 1):
    print(len(rows[i]), *rows[i])
for _ in range(q):
    if m > 1000:
        print(rng.choice(["next", "next", "next", "next", "has_next", "next", "next", "skip" if rng.random() < 0.05 else "next"]))
    else:
        print(rng.choice(["next", "next", "has_next", "skip"]))
