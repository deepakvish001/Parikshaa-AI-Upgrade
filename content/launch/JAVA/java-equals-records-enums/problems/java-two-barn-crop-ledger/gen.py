import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["WHEAT", "RICE", "BAJRA", "MAIZE", "GRAM", "MUSTARD"]
big = kind == "huge"
def amt():
    return rng.randint(999999000, 10**9) if big else rng.randint(1, 3)
print(q)
if kind == "ledger":
    for i in range(q):
        if i < q // 2:
            print("add", 1, rng.choice(names), rng.randint(100, 999))
        elif i % 100 == 0 or i == q - 1:
            print("list", 1)
        else:
            print("take", 1, rng.choice(names), 1)
else:
    pool = names[:2] if kind == "two" else names
    for i in range(q):
        r = rng.randint(1, 100)
        b = rng.randint(1, 2)
        if i == q - 1:
            print("list", b)
        elif r <= (60 if big else 35):
            print("add", b, rng.choice(pool), amt())
        elif r <= 60:
            print("take", b, rng.choice(pool), amt())
        elif r <= 70:
            print("clear", b, rng.choice(pool))
        elif r <= (90 if kind == "pour" else 76):
            print("pour", b, 3 - b)
        else:
            print("list", b)
