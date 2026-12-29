import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["meera", "ravi", "tara", "kabir", "zoya"]
halls, rows, rushes = {}, [], 0


def make(h):
    k = rng.randint(1, 4) if kind != "big" else rng.randint(6, 12)
    pool = [r + str(c) for r in "abc" for c in range(1, 5)]
    halls[h] = rng.sample(pool, k) if kind != "twin" else ["a1", "a2", "a3"]
    rows.append("hall " + h + " " + " ".join(halls[h]))


make("h1")
make("h2")
while len(rows) < q - 1:
    x = rng.random()
    h = rng.choice(list(halls))
    s = rng.choice(halls[h]) if rng.random() < 0.95 else "z9"
    p = rng.choice(people + (["last", "last"] if rushes else []))
    if x < (0.2 if kind == "rush" else 0.06) and rushes < 10:
        rushes += 1
        rows.append(f"rush {h} {s} {rng.randint(2, 6)}")
    elif x < 0.42:
        rows.append(f"book {h} {s} {rng.choice(people)}")
    elif x < 0.72:
        rows.append(f"cancel {h} {s} {p}")
    elif x < 0.82:
        rows.append(f"owner {h} {s}")
    elif x < 0.92:
        rows.append(f"free {h}")
    elif x < 0.96:
        rows.append("asked")
    elif x < 0.98 and kind != "big":
        make(rng.choice(["h1", "h2", "h3"]))
    elif rng.random() < 0.3:
        rows.append("block " + rng.choice(people))
rows.append("free h1")
print(q)
print("\n".join(rows))
