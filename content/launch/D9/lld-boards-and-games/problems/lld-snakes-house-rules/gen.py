import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["asha", "ravi", "meena", "kabir", "tara", "john"]
last, names, rows = {}, {}, []


def start(g):
    last[g] = rng.randint(100, 200) if kind == "large" else rng.randint(12, 30)
    k = rng.randint(1, 6) if kind == "large" else rng.randint(1, 3)
    names[g] = rng.sample(people, k)
    rows.append(f"game {g} {last[g]} {k} " + " ".join(names[g]))
    for _ in range(rng.randint(1, 4)):
        jump(g)
    for _ in range(rng.randint(0, 3)):
        rule(g)


def jump(g):
    if rng.random() < 0.15:
        rows.append(f"jump {g} {rng.randint(0, last[g] + 1)} {rng.randint(0, last[g] + 1)}")
    else:
        rows.append(f"jump {g} {rng.randint(1, last[g] - 1)} {rng.randint(1, last[g])}")


def rule(g):
    pool = ["start", "bounce", "again", "slip", "rest"]
    if kind == "order":
        pool = ["bounce", "slip", "slip"]
    if kind == "own":
        pool = ["slip", "rest", "again"]
    name = rng.choice(pool)
    value = {"start": rng.randint(1, 6), "bounce": last[g], "again": rng.randint(1, 6),
             "slip": rng.randint(2, 7), "rest": rng.randint(1, last[g] - 1)}[name]
    rows.append(f"{name} {g} {value}")


for g in ("a", "b"):
    start(g)
while len(rows) < q - 1:
    g = rng.choice(["a", "b"])
    x = rng.random()
    if x < 0.1:
        start(g)
    elif x < 0.2:
        jump(g)
    elif x < 0.28:
        rule(g)
    elif x < 0.7:
        k = rng.randint(10, 60) if kind == "large" else rng.randint(1, 5)
        rows.append(f"roll {g} {k} " + " ".join(str(rng.randint(1, rng.choice([6, 6, 12]))) for _ in range(k)))
    elif x < 0.85:
        rows.append(f"where {g} {rng.choice(names[g])}")
    else:
        rows.append(rng.choice(["turn", "turn", "winner"]) + f" {g}")
rows = rows[:q - 1]
rows.append("turn a")
print(q)
print("\n".join(rows))
