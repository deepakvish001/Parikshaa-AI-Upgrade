import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["a", "b", "c"]
size, marks, rows = {}, {}, []


def start(g):
    n = rng.randint(2, 5) if kind != "large" else rng.randint(8, 15)
    need = rng.randint(2, n) if kind != "large" else rng.randint(4, 6)
    if kind == "full":
        need = n
    if kind == "gap":
        n, need = rng.randint(4, 6), 4
    k = 2 if kind == "gap" else rng.choice([2, 2, 3, 4])
    size[g], marks[g] = n, rng.sample(["x", "o", "z", "w"], k)
    rows.append(f"game {g} {n} {need} {k} " + " ".join(marks[g]))
    for m in marks[g]:
        if rng.random() < 0.85:
            seat(g, m)


def seat(g, m):
    cells = size[g] ** 2
    x = rng.random()
    if kind == "scribble":
        x = rng.choice([0.1, 0.9])
    if x < 0.4:
        rows.append(f"near {g} {m} {rng.randint(0, cells)}")
    elif x < 0.75:
        k = rng.randint(1, 60 if kind == "large" else 12)
        rows.append(f"script {g} {m} {k} " + " ".join(str(rng.randint(-1, cells)) for _ in range(k)))
    else:
        rows.append(f"scribble {g} {m}")


for g in names:
    start(g)
while len(rows) < q - 1:
    g = rng.choice(names)
    x = rng.random()
    if x < 0.12:
        start(g)
    elif x < 0.35:
        seat(g, rng.choice(marks[g]))
    elif x < 0.7:
        rows.append(f"play {g} {rng.randint(20, 60) if kind == 'large' else rng.randint(1, 6)}")
    else:
        rows.append(rng.choice(["turn", "winner", "show", "show"]) + f" {g}")
rows = rows[:q - 1]
rows.append("show a")
print(q)
print("\n".join(rows))
