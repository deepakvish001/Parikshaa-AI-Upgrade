import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, asks, hop, lagtop, lefttop, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
pool = ["rider", "wallet", "menu", "kitchen", "offers", "address", "price", "stock", "coupon", "maps", "order", "app"]
rng.shuffle(pool)
rows, names = [], []
for i in range(n):
    steps = []
    for _ in range(rng.randint(1, 5 if kind == "wide" else 4)):
        if names and rng.random() < 0.55:
            steps.append(names[-1] if kind == "deep" and rng.random() < 0.6 else rng.choice(names))
        else:
            steps.append(str(rng.choice([1, 2, 5, 10, 20, 30])))
    rows.append(f"server {pool[i]} {rng.choice([0, 3, 777, rng.randint(0, 10**6)])} {rng.choice([0, 0, rng.randint(0, lagtop)])} " + " ".join(steps))
    names.append(pool[i])
for _ in range(asks):
    rows.append(f"ask {rng.randint(1, lefttop)} {rng.choice(names[-3:])}")
print(len(rows) + 1)
print(hop)
print("\n".join(rows))
