import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
print(t)
words = ["good", "cold", "tasty", "salty", "late", "ok"]
for _ in range(t):
    n = m if kind == "full" else rng.randint(0, m)
    print(n)
    for _ in range(n):
        roll = "-" if rng.random() < 0.3 else str(rng.randint(1, 999))
        rating = "-" if rng.random() < 0.3 else str(rng.randint(0, 5))
        note = "-" if rng.random() < (0.9 if kind == "quiet" else 0.4) else rng.choice(words)
        if kind == "oneblank":
            roll, rating = str(rng.randint(1, 999)), str(rng.randint(0, 5))
            pick = rng.randint(0, 2)
            if pick == 0:
                roll = "-"
            elif pick == 1:
                rating = "-"
        print(roll, rating, note)
