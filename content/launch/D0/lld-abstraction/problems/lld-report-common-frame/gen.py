import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["asha", "ravi", "meera", "kabir", "zoya", "dev"]
items = ["chai", "samosa", "idli", "lassi", "poha"] if kind != "large" else [f"item-{i}" for i in range(12)]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.22:
        rows.append(f"sale {rng.choice(items)} {rng.randint(1, 10000 if kind == 'large' else 50)}")
    elif x < 0.32:
        rows.append("class " + " ".join(rng.sample(people, rng.randint(1, 3 if kind == "few" else 6))))
    elif x < 0.55:
        rows.append(f"present {rng.choice(people)}")
    elif x < 0.65:
        rows.append(f"join {rng.choice(people)}")
    else:
        rows.append("print " + rng.choice(["sales", "absent", "absent", "visits"] if kind != "own" else ["visits", "absent"]))
rows.append("print " + rng.choice(["sales", "absent"]))
print(q)
print("\n".join(rows))
