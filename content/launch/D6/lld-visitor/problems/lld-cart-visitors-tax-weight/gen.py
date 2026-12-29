import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
small = kind != "large"
names = ["pen", "tea", "sun", "mango", "atlas"]
carts = ["main", "home", "gift", "hostel"]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if x < (0.25 if kind == "carts" else 0.1):
        rows.append(f"cart {rng.choice(carts)}")
    elif x < 0.6:
        k = rng.choice(["book", "fruit", "lamp", "lamp"] if kind != "tax" else ["fruit", "lamp"])
        n = rng.choice(names)
        top = 60 if small else 10000
        if k == "book":
            rows.append(f"book {n} {rng.randint(1, top)} {rng.randint(1, 90 if small else 1000)}")
        elif k == "fruit":
            rows.append(f"fruit {n} {rng.randint(1, 3 * top if small else top)} {rng.randint(1, 1500 if small else 10000)}")
        else:
            rows.append(f"lamp {n} {rng.randint(1, top)} {rng.randint(1, 500)} {rng.randint(1, 100)}")
    else:
        rows.append(rng.choice(["tax", "tax", "weight", "labels", "cost", "truck"]))
rows.append(rng.choice(["labels", "truck", "cost"]))
print(q)
print("\n".join(rows))
