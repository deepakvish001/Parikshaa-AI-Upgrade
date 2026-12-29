import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["meera", "ravi", "tara", "kabir", "zoya", "anu"]
pool = [r + str(c) for r in "abc" for c in range(1, 5)]
rows, rushes = [], 0


def make():
    global seats
    seats = rng.sample(pool, rng.randint(9, 12) if kind == "large" else rng.randint(3, 8))
    rows.append("hall " + " ".join(seats))


def rush():
    n = rng.randint(2, 5)
    names = rng.sample(pool, 12)
    if rng.random() < (0.8 if kind == "cross" else 0.2 if kind == "apart" else 0.5):
        core = names[:2]
        groups = [core + names[2 + i * 2: 2 + i * 2 + rng.randint(0, 2)] for i in range(n)]
        for i, g in enumerate(groups):
            rng.shuffle(g)
            if i < 2:
                g.sort(key=lambda s: s != core[i])
    else:
        groups = [names[i * 2: i * 2 + rng.randint(1, 2)] for i in range(n)]
    rows.append("rush " + " / ".join(" ".join(g) for g in groups))


make()
if q > 6 and rng.random() < 0.8:
    rows.append("poor zoya")
    rows.append("broken anu")
while len(rows) < q - 1:
    x = rng.random()
    if x < (0.2 if kind in ("cross", "apart") else 0.04) and rushes < 10:
        rushes += 1
        rush()
    elif x < 0.7:
        w = rng.sample(seats, rng.randint(1, min(3, len(seats))))
        if rng.random() < 0.15:
            w.append(rng.choice(w))
        if rng.random() < 0.05:
            w.append("z9")
        rows.append("book " + rng.choice(people) + " " + " ".join(w))
    elif x < 0.85:
        rows.append("show")
    elif x < 0.97:
        make()
rows.append("show")
print(q)
print("\n".join(rows))
