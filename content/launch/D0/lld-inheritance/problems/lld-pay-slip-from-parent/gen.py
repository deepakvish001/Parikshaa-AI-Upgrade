import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "ravi", "meena", "john-2", "bala"][: 5 if kind != "two" else 2]
top = 10000 if kind == "large" else 40
rows, made = [], []
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.15 or not made:
        n = rng.choice(names)
        k = rng.choice(["employee", "manager", "sales", "director"] if kind != "own" else ["manager", "director"])
        extra = "" if k == "employee" else f" {rng.randint(0, 1000000 if kind == 'large' else 3000)}" if k == "sales" else f" {rng.randint(0, 100 if kind == 'large' else 5)}"
        rows.append(f"{k} {n} {30 * rng.randint(1, top)}{extra}")
        if n not in made:
            made.append(n)
    elif x < 0.35:
        rows.append(f"leave {rng.choice(made)} {rng.randint(1, 31 if rng.random() < 0.1 else 4)}")
    else:
        rows.append(f"{rng.choice(['parts', 'pay', 'slip'])} {rng.choice(made)}")
rows.append(f"slip {rng.choice(made)}" if made else "employee asha 30")
print(q)
print("\n".join(rows))
