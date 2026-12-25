import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = m if kind == "big" else rng.randint(1, m)
    print(n)
    ids = rng.sample(range(1, 1000001), n)
    for i in range(n):
        score = rng.randint(0, 100)
        minutes = rng.randint(1, 300)
        if kind in ("ties", "big"):
            score, minutes = rng.choice([0, 50, 100]), rng.randint(1, 2)
        if kind == "nomiss":
            score, minutes = rng.randint(0, 3), rng.randint(1, 3)
        miss = {"nomiss": 0, "allmiss": 1, "ties": 0.3, "big": 0.2}.get(kind, 0.25)
        if rng.random() < miss:
            score = "?"
        if kind == "allmiss":
            minutes = rng.randint(1, 3)
        print(ids[i], score, minutes)
