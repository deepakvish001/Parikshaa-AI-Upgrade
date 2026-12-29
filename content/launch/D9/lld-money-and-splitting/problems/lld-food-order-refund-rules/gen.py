import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
places = ["dosahut", "biryani", "chaat"]
dishes = ["dosa", "idli", "rice", "tea"]
people = ["asha", "bala", "charu", "dev"]
riders = ["ravi", "sonu", "tara", "uma"]
rows = [f"restaurant {p} {rng.randint(0, 100 if big else 9)}" for p in places[:2]]
top = 10000 if big else 99
rows += [f"dish {p} {d} {rng.randint(1, top)}" for p in places[:2] for d in dishes[:3]]
rows += [f"rider {r}" for r in riders[:1 if kind == "riders" else 2]]
orders = 0
def someone():
    return rng.randint(max(1, orders - 5), orders + (rng.random() < 0.05)) if orders else 1
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.02:
        name = rng.choice(places[:2])
        rows.append(f"restaurant {name} {rng.randint(0, 9)}")
    elif x < 0.04:
        rows.append("rider " + rng.choice(riders))
    elif x < 0.12:
        rows.append(f"dish {rng.choice(places[:2])} {rng.choice(dishes)} {rng.randint(1, top)}")
    elif x < 0.14:
        rows.append(f"undish {rng.choice(places[:2])} {rng.choice(dishes)}")
    elif x < 0.22:
        c = rng.choice(people)
        p = rng.choice(places[:2])
        for _ in range(rng.randint(1, 3)):
            rows.append(f"add {c} {p if rng.random() < 0.9 else rng.choice(places)} {rng.choice(dishes)} {rng.randint(1, 20 if big else 3)}")
        if rng.random() < 0.4:
            rows.append(f"dish {p} {rng.choice(dishes)} {rng.randint(1, top)}")
        if rng.random() < 0.8:
            rows.append(f"total {c}")
            rows.append(f"place {c}")
            orders += 1
    elif x < 0.25:
        rows.append("total " + rng.choice(people))
    elif x < 0.27:
        rows.append("clear " + rng.choice(people))
    elif x < 0.30:
        c = rng.choice(people)
        rows.append("place " + c)
    elif x < 0.32:
        rows.append(f"flatfee {rng.randint(0, 100 if big else 30)}")
    elif x < 0.37:
        rows.append(rng.choice([f"rule {rng.randint(0, 100)}", f"kind {rng.randint(0, 30)}"]))
    elif x < 0.51:
        rows.append(f"cook {someone()}")
    elif x < 0.67:
        rows.append(f"pickup {someone()}")
    elif x < 0.73:
        rows.append(f"deliver {someone()}")
    elif x < 0.83:
        rows.append(f"cancel {someone()}")
    elif x < 0.90:
        rows.append(f"bill {someone()}")
    elif x < 0.95:
        rows.append(f"status {someone()}")
    else:
        rows.append("earned")
rows = rows[:q - 1] + ["earned"]
print(q, rng.randint(1, 100 if big else 9), rng.randint(1, 10000) if big else rng.choice([60, 150, 300]), rng.randint(0, 100))
print("\n".join(rows))
