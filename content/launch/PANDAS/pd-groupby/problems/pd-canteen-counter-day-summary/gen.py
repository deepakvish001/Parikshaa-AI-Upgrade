import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
names = ["chai", "dosa", "idli", "juice", "poha", "roll", "samosa", "thali", "vada", "maggi"]
print(t)
for _ in range(t):
    n = top if kind == "big" else rng.randint(1, top)
    pool = rng.sample(names, 1 if kind == "one" else 10 if kind == "big" else rng.randint(2, 5))
    print(n)
    for _ in range(n):
        if kind == "max":
            print(rng.choice(pool), 20, 200)
        elif kind == "same":
            print(rng.choice(pool), 2, rng.randint(1, 200))
        else:
            print(rng.choice(pool), rng.randint(1, 20), rng.randint(1, 200))
