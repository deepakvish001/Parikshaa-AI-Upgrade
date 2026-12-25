import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
names = ["chai", "dal", "dosa", "kheer", "poha", "roti", "sabzi", "thali"]
print(t)
for _ in range(t):
    n = top if kind == "big" else rng.randint(1, top)
    pool = rng.sample(names, 8 if kind == "big" else rng.randint(1, 4))
    silent = {x for x in pool if rng.random() < 0.3}
    print(n)
    for _ in range(n):
        name = rng.choice(pool)
        if kind == "blank" or (name in silent and kind == "mix"):
            s = "-"
        elif kind == "full":
            s = rng.randint(1, 5)
        else:
            s = "-" if rng.random() < 0.4 else rng.randint(1, 5)
        print(name, s)
