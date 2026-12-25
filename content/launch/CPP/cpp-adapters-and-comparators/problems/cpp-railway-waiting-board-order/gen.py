import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
pool = max(3, q // 3)
ids = rng.sample(range(1, 10 ** 9), pool) if kind in ("wide", "big") else list(range(1, pool + 1))
for i in range(q):
    r = rng.randint(1, 100)
    pnr = rng.choice(ids)
    book = 80 if kind == "big" else 50
    if r <= book or i < 2:
        if kind == "young":
            age = rng.randint(1, 59)
        elif kind == "old":
            age = rng.randint(60, 63)
        elif kind == "wide":
            age = rng.randint(1, 120)
        else:
            age = rng.choice([1, 30, 59, 60, 61, 120])
        if kind == "samestamp":
            stamp = 7
        elif kind == "wide":
            stamp = rng.randint(1, 10 ** 9)
        else:
            stamp = rng.randint(1, 4)
        print("B", pnr, age, stamp)
    elif r <= book + (6 if kind == "big" else 15):
        print("C", pnr)
    elif r <= book + (8 if kind == "big" else 25):
        print("F")
    else:
        print("P", pnr)
