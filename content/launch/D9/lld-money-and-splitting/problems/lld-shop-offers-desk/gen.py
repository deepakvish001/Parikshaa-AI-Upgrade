import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
items = ["pen", "soap", "rice", "milk"]
groups = ["daily", "bank", "fest"]
running, made, rows = [], 0, []


def price():
    return rng.randint(1, 100000) if big else rng.choice([5, 10, 10, 20, 30])


while len(rows) < q - 1:
    x = rng.random()
    if x < 0.08:
        rows.append("basket " + rng.choice(["main", "two", "three"]))
    elif x < 0.3:
        rows.append(f"put {rng.choice(items)} {price()} {rng.randint(1, 100 if big else 5)}")
    elif x < 0.38:
        rows.append(f"take {rng.choice(items)} {rng.randint(1, 50 if big else 5)}")
    elif x < 0.56 and len(running) < 12:
        made += 1
        name = f"o{made}"
        running.append(name)
        g, i = rng.choice(groups), rng.choice(items)
        how = rng.choice(["big", "big", "free"] if kind == "own" else ["free", "percent", "pair", "big"])
        if how == "free":
            rows.append(f"free {g} {name} {i} {rng.randint(1, 3)} {rng.randint(1, 2)}")
        elif how == "percent":
            rows.append(f"percent {g} {name} {i} {rng.choice([10, 25, 33, 50, 100])}")
        elif how == "pair":
            j = rng.choice([k for k in items if k != i])
            rows.append(f"pair {g} {name} {i} {j} {price()}")
        else:
            rows.append(f"big {g} {name} {rng.randint(1, 100000 if big else 150)} {rng.randint(1, 100000) if big else rng.choice([10, 20, 60])}")
    elif x < 0.66:
        if running and rng.random() < 0.8:
            rows.append("end " + running.pop(rng.randrange(len(running))))
        else:
            rows.append("end nobody")
    else:
        rows.append("bill")
rows.append("bill")
print(q)
print("\n".join(rows))
