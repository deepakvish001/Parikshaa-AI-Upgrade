import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
items = ["rice", "soap", "tea", "oil", "salt"]
rows, cart, bills = [], [], []
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.08:
        if kind != "flat" and rng.random() < 0.6:
            rows.append(f"bulk {rng.choice([100, 200, 300, 500])} {rng.choice([10, 15, 25, 33, 50])}")
        else:
            rows.append(f"flat {rng.choice([20, 75, 150, 400])}")
    elif x < 0.42:
        name = rng.choice(items)
        if kind == "large":
            rows.append(f"add {name} {rng.randint(1, 10000)} {rng.randint(1, 100)}")
        else:
            rows.append(f"add {name} {rng.randint(10, 120)} {rng.randint(1, 3)}")
        cart.append(name)
    elif x < 0.5:
        rows.append("cart")
    elif x < 0.62:
        rows.append("checkout")
        if cart:
            bills.append(cart)
            cart = []
    elif bills and x < 0.92:
        n = rng.randint(max(0, len(bills) - 4), len(bills) - 1)
        rows.append(f"refund {n + 1} {rng.choice(bills[n]) if rng.random() < 0.8 else rng.choice(items)}")
    else:
        rows.append(f"paid {rng.randint(1, len(bills) + 1)}")
rows.append("cart")
print(q)
print("\n".join(rows))
