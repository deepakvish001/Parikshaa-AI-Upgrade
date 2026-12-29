import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
names = ["tailor", "sweets", "books"][: 1 if kind == "single" else 3]
rows, have = [], []
edge = [8, 9, 10, 13, 14, 19, 20, 21, 22, 23, 0]
while len(rows) < q - 1:
    x = rng.random()
    if len(have) < len(names) or x < (0.12 if kind == "shut" else 0.04):
        name = names[len(have)] if len(have) < len(names) else rng.choice(have)
        if name not in have:
            have.append(name)
        rows.append("new " + name)
        if kind == "shut":
            # one weekday is left open, SUN means none
            keep = rng.choice(days)
            rows += [f"holiday {name} {d}" for d in rng.sample(days, 7) if d != keep]
            rows.append(f"wait {name} {keep} {rng.choice([20, 21, 22, 23, 9])}")
        continue
    name = rng.choice(have)
    d = rng.choice(days)
    h = rng.choice(edge) if rng.random() < 0.7 else rng.randint(0, 23)
    if x < 0.2:
        rows.append(f"holiday {name} {d}")
    elif x < 0.45:
        rows.append(f"open {name} {d} {h}")
    elif x < 0.58:
        rows.append("week " + name)
    elif x < 0.9:
        rows.append(f"wait {name} {d} {h}")
    else:
        rows.append("day " + d)
rows = rows[: q - 1]
rows.append("day " + rng.choice(days))
print(q)
print("\n".join(rows))
