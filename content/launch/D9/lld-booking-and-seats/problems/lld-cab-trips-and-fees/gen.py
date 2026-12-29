import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
top = 1000 if big else 8
cabs = [f"c{i}" for i in range(1, 7 if big else 5)]
riders = ["mina", "ravi", "tara", "john", "zoya"][: 3 if kind == "giveup" else 5]
rows = []
now = 0
services = [0]
at = 0


def place():
    return f"{rng.randint(0, top)} {rng.randint(0, top)}"


if kind == "fair":
    rows.append(f"fair {rng.randint(1, 6)}")
    services.append(0)
    at = 1
for c in cabs[: 2 if kind == "fees" else 4]:
    rows.append(f"cab {c} {place()}")
while len(rows) < q - 2:
    x = rng.random()
    now = min(1000000, now + rng.choice([0, 1, 20, 60, 61, 119, 120, 121, 200]))
    made = services[at]
    t = max(1, made - rng.choice([0, 0, 0, 1, 1, 2, 3])) if rng.random() < 0.95 else made + 1
    if x < 0.02:
        rows.append(rng.choice(["near", f"fair {rng.randint(1, 9)}"]))
        services.append(0)
        at = len(services) - 1
        for c in cabs[:2]:
            rows.append(f"cab {c} {place()}")
    elif x < 0.06:
        at = rng.randint(max(0, len(services) - 3), len(services) - 1)
        rows.append(f"use {at + 1}")
    elif x < 0.08:
        rows.append(f"cab {rng.choice(cabs)} {place()}")
    elif x < 0.28:
        rows.append(f"request {rng.choice(riders)} {place()} {now}")
        services[at] = min(999, made + (1 if made < 2 or rng.random() < 0.6 else 0))
    elif x < 0.42:
        rows.append(f"arrive {t}")
    elif x < 0.52:
        rows.append(f"start {t}")
    elif x < 0.64:
        rows.append(f"finish {t} {place()}")
    elif x < (0.68 if kind == "giveup" else 0.76):
        rows.append(f"cancel {t} {now}")
    elif x < 0.86:
        rows.append(f"giveup {t} {now}")
    elif x < 0.94:
        rows.append(f"show {t}")
    else:
        rows.append(f"owes {rng.choice(riders)}")
rows = rows[: q - 2] + ["show 1", "owes ravi"]
print(len(rows))
print("\n".join(rows))
