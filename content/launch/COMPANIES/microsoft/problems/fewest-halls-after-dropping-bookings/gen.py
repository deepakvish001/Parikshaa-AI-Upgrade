import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
big = n > 100
top = 10**6 if big else 12
for i in range(n):
    s = rng.randint(0, top - 2)
    e = rng.randint(s + 1, min(top, s + (top // 3 if big else 6)))
    f = 1 if rng.random() < 0.25 else 0
    rows.append([s, e, f])
k = rng.randint(0, n)
if kind == "free":
    for r in rows:
        r[2] = 0
    k = rng.randint(0, n // 2)
elif kind == "allfixed":
    for r in rows:
        r[2] = 1
elif kind == "fewcuts":
    k = rng.randint(0, 2)
elif kind == "everything":
    for r in rows:
        r[2] = 0
    k = n
elif kind == "touch":
    rows = []
    for i in range(n):
        s = rng.randint(0, 4) * 2
        rows.append([s, s + 2, 1 if rng.random() < 0.3 else 0])
    k = rng.randint(0, n // 2)
elif kind == "pile":
    rows = []
    for i in range(n):
        s = rng.randint(0, 1000 if big else 3)
        e = (10**6 - rng.randint(0, 1000)) if big else 12 - rng.randint(0, 3)
        rows.append([s, e, 0])
    k = rng.randint(0, 3)
elif kind == "nested":
    rows = []
    for i in range(n):
        rows.append([i, 10**6 - i if big else 30 - i, 1 if rng.random() < 0.1 else 0])
    k = n // 3
print(n, k)
for r in rows:
    print(*r)
