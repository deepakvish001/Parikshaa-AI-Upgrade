import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["asha", "ravi", "meena", "john"][: 2 if kind == "two" else 4]
good = ["ordinary", "express", "day"]
bad = ["tram", "expres", "ordinary2", "day-", "constructor", "night"]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    who = rng.choice(people)
    if x < (0.12 if kind == "long" else 0.3):
        pool = bad if rng.random() < (0.6 if kind == "bad" else 0.2) else good[: 2 if kind == "two" else 3]
        rows.append(f"buy {who} {rng.choice(pool)}")
    elif x < 0.65:
        rows.append(f"ride {who} {rng.randint(1, 1000 if kind == 'long' else 30)}")
    else:
        rows.append(f"fare {who}")
rows.append("fare asha")
print(q)
print("\n".join(rows))
