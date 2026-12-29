import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["asha", "ravi", "meena", "kabir", "zoya", "arjun", "tara", "dev", "isha", "om", "nila"]
rows = []
names = ["asha", "ravi"]


def fresh():
    global names
    n = 11 if kind == "large" else rng.randint(2, 5)
    names = rng.sample(pool, n)
    overs = rng.randint(20, 50) if kind == "large" else rng.randint(1, 3)
    target = 0 if kind == "large" or rng.random() < 0.6 else rng.randint(3, 30)
    rows.append(f"new {overs} {target} {n} " + " ".join(names))


fresh()
while len(rows) < q - 1:
    x = rng.random()
    if x < (0.004 if kind == "large" else 0.04):
        fresh()
    elif x < 0.07:
        rows.append("other")
    elif x < 0.09 or (kind == "late" and x < 0.14):
        rows.append(f"late {rng.choice(pool)}{rng.randint(1, 9)}")
    elif x < 0.55:
        k = rng.choice(["hit"] * 5 + ["wide", "wide", "noball", "byes"] + (["out", "runout", "penalty"] if kind != "large" or rng.random() < 0.15 else ["hit"]))
        if k in ("out", "penalty"):
            rows.append(k)
        elif k in ("hit", "noball"):
            rows.append(f"{k} {rng.randint(0, 6)}")
        else:
            rows.append(f"{k} {rng.choice([0, 0, 1, 1, 2, 3, 4, 5])}")
    elif x < (0.72 if kind == "undo" else 0.61):
        rows.append("undo")
    else:
        k = rng.choice(["score", "batting", "batting", "result", "runs", "extras"])
        rows.append(k if k != "runs" else f"runs {rng.choice(names + pool[:2])}")
rows.append("score")
print(q)
print("\n".join(rows))
