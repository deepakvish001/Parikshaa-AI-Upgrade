import random
import sys

# Args: seed m q kind
#   random / wide / deep / empty  how the cartons are nested and filled
#   deepread  one very deep chain with all the books at the bottom, read through
#   ladder    a deep chain with one book behind each inner carton, skipped often
#   gaps      mostly empty cartons with a few books, skipped often

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
if kind in ("deepread", "ladder", "gaps"):
    if kind == "gaps":
        rows = [[] for _ in range(m + 1)]
        for j in range(2, m + 1):
            rows[rng.randint(max(1, j - 3), j - 1)].append(-j)
        for _ in range(m // 5):
            row = rows[rng.randint(1, m)]
            row.insert(rng.randint(0, len(row)), rng.randint(1, 10**6))
        ops = ["skip", "next", "next", "has_next"]
    else:
        rows = [[]] + [[-(j + 1)] for j in range(1, m)] + [[]]
        if kind == "deepread":
            rows[m] = [rng.randint(1, 10**6) for _ in range(min(q, 10**5 - m))]
            ops = ["next"] * 9 + ["has_next"]
        else:
            for j in range(1, m):
                rows[j].append(rng.randint(1, 10**6))
            rows[m] = [rng.randint(1, 10**6) for _ in range(3)]
            ops = ["next", "skip", "next", "has_next"]
    print(m, q)
    for i in range(1, m + 1):
        print(len(rows[i]), *rows[i])
    for _ in range(q):
        print(rng.choice(ops))
    sys.exit()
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
