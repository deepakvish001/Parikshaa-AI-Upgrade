import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "ravi", "meena", "john"]
if kind == "large":
    names += [f"user-{i}" for i in range(30)]
rows = []
made = {}
now = rng.randint(0, 20)
while len(rows) < q:
    n = rng.choice(names)
    if n not in made or (rng.random() < 0.03 and len(rows) < q - 1):
        w = rng.randint(1, 400 if kind == "large" else 12)
        made[n] = w
        rows.append(f"guard {n} {rng.randint(1, 20 if kind == 'deep' else 4)} {w}")
        continue
    now += rng.choice([0, 0, 1, 1, 2, 3, made[n]]) if kind != "large" else rng.randint(0, 40)
    x = rng.random()
    rows.append(("wrong" if x < (0.75 if kind != "deep" else 0.9) else "right" if x < 0.87 or kind == "deep" else "left") + f" {n} {now}")
if rows[-1].startswith("guard"):
    rows[-1] = f"left {next(iter(made))} {now}" if rows[-1].split()[1] != next(iter(made)) else f"wrong {rows[-1].split()[1]} {now}"
print(q)
print("\n".join(rows))
