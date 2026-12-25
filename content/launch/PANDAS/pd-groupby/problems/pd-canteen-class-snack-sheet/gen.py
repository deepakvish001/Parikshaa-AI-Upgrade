import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
snacks = ["bun", "idli", "poha", "samosa", "upma", "vada"]
print(t)
for _ in range(t):
    n = top if kind == "big" else rng.randint(1, top)
    print(n)
    for _ in range(n):
        if kind == "few":
            print(rng.choice([2, 10]), rng.choice("AB"), rng.choice(snacks[:2]), rng.randint(1, 10))
        elif kind == "max":
            print(rng.choice([1, 11]), "A", "bun", 10)
        else:
            print(rng.randint(1, 12), rng.choice("ABCDEF"), rng.choice(snacks), rng.randint(1, 10))
