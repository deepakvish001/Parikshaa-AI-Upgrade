import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["diwali", "rakhi", "member", "student"]
rows, tills = ["till"], 1
while len(rows) < q - 1:
    x = rng.random()
    big = kind == "large"
    if x < 0.05:
        rows.append("till")
        tills += 1
    elif x < 0.13:
        rows.append(f"off {rng.choice(names)} {rng.randint(1, 1000 if big else 40)}")
    elif x < (0.35 if kind == "half" else 0.2):
        rows.append(f"half {rng.choice(names)} {rng.randint(1, 3)}")
    elif x < 0.4:
        rows.append(rng.choice(["clear", "take", "take", "who"]))
    elif x < 0.85:
        rows.append(f"sell {rng.randint(1, tills)} {rng.randint(1, 100000 if big else 99)}")
    else:
        rows.append(f"takings {rng.randint(1, tills)}")
rows.append("takings 1")
print(q)
print("\n".join(rows))
