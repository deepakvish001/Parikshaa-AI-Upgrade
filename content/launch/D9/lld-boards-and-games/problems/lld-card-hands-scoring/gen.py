import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["asha", "ravi", "meena", "kabir", "tara", "john"]
names, rows = {}, []


def start(t):
    big = kind == "large"
    p = rng.randint(2, 6) if big else rng.randint(1, 3)
    c = rng.randint(80, 104) if big else rng.randint(0, 24)
    top = 13 if big or kind == "mix" else 5
    names[t] = rng.sample(people, p)
    cards = [f"{rng.choice([rng.randint(1, top), rng.randint(9, 13)] if kind != 'pairs' else [rng.randint(1, 4)])}{rng.choice('cdhs')}" for _ in range(c)]
    rows.append(" ".join([f"table {t} {p}", *names[t], str(c), *cards]))
    if rng.random() < 0.8:
        rows.append(f"deal {t} {rng.randint(1, 5)}")


def rule(depth=0):
    x = rng.random()
    if depth < 3 and x < (0.7 if kind == "pairs" else 0.4):
        return f"pairs {rng.randint(1, 20)} {rule(depth + 1)}"
    k = rng.choice(["pips", "suit", "ends"] if kind != "own" else ["ends"])
    return f"pips {rng.choice([21, 30, rng.randint(1, 100)])}" if k == "pips" else k


for t in ("a", "b"):
    start(t)
while len(rows) < q - 1:
    t = rng.choice(["a", "b"])
    x = rng.random()
    who = rng.choice(names[t])
    if x < 0.08:
        start(t)
    elif x < 0.18:
        rows.append(f"deal {t} {rng.randint(1, 3)}")
    elif x < 0.38:
        rows.append(f"swap {t} {who} {rng.randint(1, 6)}")
    elif x < 0.55:
        rows.append(f"hand {t} {who}")
    elif x < 0.62:
        rows.append(f"left {t}")
    elif x < 0.82:
        rows.append(f"score {t} {who} {rule()}")
    else:
        rows.append(f"best {t} {rule()}")
rows = rows[:q - 1]
rows.append(f"hand a {names['a'][0]}")
print(q)
print("\n".join(rows))
