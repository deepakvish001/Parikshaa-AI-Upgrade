import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "ravi", "meena"]
if kind == "large":
    names += [f"emp-{i}" for i in range(20)]
need_days = {"casual": 2, "sick": 0, "earned": 7, "study": 20}
rows = []
made = set()
while len(rows) < q:
    n = rng.choice(names)
    if n not in made or (rng.random() < 0.05 and len(rows) < q - 1):
        made.add(n)
        rows.append(f"person {n} {rng.randint(200, 1000) if kind == 'large' else rng.randint(0, 40)}")
        continue
    x = rng.random()
    if x < 0.55:
        k = rng.choice(list(need_days))
        notice = max(0, rng.choice([need_days[k], need_days[k], need_days[k] - 1, need_days[k] + 1, rng.randint(0, 25)]))
        days = rng.randint(4, 14) if kind == "manager" and rng.random() < 0.7 else rng.randint(1, 100 if kind == "large" and rng.random() < 0.2 else 8)
        rows.append(f"ask {n} {k} {days} {notice}")
    elif x < 0.8:
        rows.append(f"settle {n} {'yes' if rng.random() < 0.7 else 'no'}")
    else:
        rows.append(f"left {n}")
if rows[-1].startswith("person"):
    n = rows[-1].split()[1]
    first = rows[0].split()[1]
    rows[-1] = f"left {first}"
print(q)
print("\n".join(rows))
