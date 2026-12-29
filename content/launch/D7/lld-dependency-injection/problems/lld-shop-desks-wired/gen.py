import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
items = ["pen", "book", "ink", "bag"]
people = ["asha", "ravi", "meena"]
big = kind == "large"
rows = []
while len(rows) < q - 2:
    x = rng.random()
    shop = rng.choice(["north", "south"])
    if x < 0.2 or len(rows) < 3:
        cost = 0 if rng.random() < 0.15 else rng.randint(1, 1000 if big else 30)
        rows.append(f"price {shop} {rng.choice(items)} {cost}")
    elif x < 0.5:
        rows.append(f"order {shop} {rng.choice(people)} {rng.choice(items)} {rng.randint(1, 100 if big else 5)}")
    elif x < 0.78:
        rows.append(f"refund {shop} {rng.choice(people)} {rng.randint(1, 100000 if big else 60)}")
    elif x < 0.92:
        rows.append(f"total {shop}")
    else:
        rows.append(f"try {0 if rng.random() < 0.2 else rng.randint(1, 1000 if big else 20)} {rng.randint(1, 100 if big else 9)}")
rows.append("total north")
rows.append("total south")
print(q)
print("\n".join(rows))
