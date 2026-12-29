import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, names = [], []
big = kind == "large"
top = 100000 if big else 60
while len(rows) < q - 2:
    x = rng.random()
    if not names or (x < 0.12 and len(names) < 40):
        n = rng.choice(["asha", "ravi", "meena", "tea", "diwali"]) + str(len(names) + 1)
        names.append(n)
        gift = kind == "gifts" or rng.random() < 0.5
        rows.append(f"{'gift' if gift else 'open'} {n} {rng.randint(1, top)}")
    elif x < 0.3:
        rows.append(f"bonus {rng.randint(1, top // 3)}")
    elif x < 0.65:
        rows.append(f"pay {rng.choice(names)} {rng.randint(1, top)}")
    elif x < 0.92:
        rows.append(f"balance {rng.choice(names)}")
    else:
        rows.append("list")
rows += [f"balance {names[0]}", "list"]
print(len(rows))
print("\n".join(rows))
