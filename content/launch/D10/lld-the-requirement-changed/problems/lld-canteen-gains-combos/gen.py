import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
items = ["tea", "samosa", "dosa", "poha", "lassi"]
orders = ["t1", "t2", "t3"] if kind != "large" else ["t%d" % i for i in range(1, 25)]
rows = []
for it in items[:4]:
    rows.append(f"price {it} {rng.randint(5, 60)}")
deals = 0
def deal():
    global deals
    deals += 1
    k = rng.choice([1, 2, 2, 3])
    names = rng.sample(items if rng.random() < 0.2 else items[:4], k)
    body = " ".join(f"{x} {rng.randint(1, 2)}" for x in names)
    if rng.random() < (0.7 if kind == "own" else 0.35):
        return f"percent p{deals} {rng.randint(1, 40)} {k} {body}"
    return f"combo c{deals} {rng.randint(10, 60 * k)} {k} {body}"
rows.append(deal())
rows.append(deal())
while len(rows) < q - 1:
    x = rng.random()
    o = rng.choice(orders)
    if x < 0.05:
        rows.append(f"price {rng.choice(items)} {rng.randint(5, 60 if kind != 'large' else 1000)}")
    elif x < 0.1:
        rows.append(deal() if deals < (8 if kind != "large" else 60) else f"receipt {o}")
    elif x < 0.5:
        rows.append(f"add {o} {rng.choice(items)} {rng.randint(1, 5 if kind != 'large' else 20)}")
    elif x < 0.58:
        rows.append(f"remove {o} {rng.choice(items)} {rng.randint(1, 4)}")
    elif x < 0.61:
        if kind != "large" or rng.random() < 0.3:
            rows.append(f"close {o}")
            if len(orders) < 60:
                orders.append("t%d" % (len(orders) + 100))
    elif x < 0.9:
        rows.append(f"receipt {o}")
    else:
        rows.append(f"total {o}")
rows.append(f"receipt {orders[-1]}")
print(len(rows))
print("\n".join(rows))
