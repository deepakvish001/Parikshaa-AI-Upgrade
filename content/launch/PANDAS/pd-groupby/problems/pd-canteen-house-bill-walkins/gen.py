import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
names = ["Ashoka", "Bhagat", "Gandhi", "Kalam", "Raman", "Shivaji", "Tagore", "Vikram"]
print(t)
for _ in range(t):
    n = top if kind == "big" else rng.randint(1, top)
    pool = rng.sample(names, 8 if kind == "big" else rng.randint(1, 4))
    print(n)
    for _ in range(n):
        p = {"guests": 1.0, "houses": 0.0, "big": 0.2, "max": 0.5}.get(kind, 0.3)
        house = "-" if rng.random() < p else rng.choice(pool)
        print(house, 1000 if kind == "max" else rng.randint(1, 1000))
