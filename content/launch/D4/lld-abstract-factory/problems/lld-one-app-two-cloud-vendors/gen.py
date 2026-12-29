import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
long_names = ["wedding_shop", "tea-and-more", "book_corner"]
short = ["shop", "tea_1", "a-b"]
areas = ["bill", "bill", "big_bill", "north-east", "x"]
buyers = ["asha", "ravi", "john_2", "meena"]
many = kind == "names"
rows, apps = [], 0
while len(rows) < q - 1:
    x = rng.random()
    if not rows or x < (0.02 if many else 0.05):
        vendor = rng.choice(["nimbus", "stratus", "nimbus", "stratus", "own"])
        rows.append(f"cloud {vendor} {rng.choice(long_names if many or rng.random() < 0.5 else short)}")
    elif apps == 0 or (apps < 100 and x < (0.3 if many else 0.12)):
        rows.append("app " + ("bill" if many and rng.random() < 0.6 else rng.choice(areas)))
        apps += 1
    elif x < 0.36:
        rows.append(f"use {rng.randint(max(1, apps - 3), apps)}")
    elif x < 0.62:
        rows.append(f"place {rng.choice(buyers)} {rng.choice([rng.randint(1, 60), rng.randint(90, 130), rng.randint(1, 400)])}")
    elif x < 0.8:
        rows.append("work")
    else:
        rows.append(rng.choice(["names", "names", "used"]))
rows.append("names")
print(q)
print("\n".join(rows))
