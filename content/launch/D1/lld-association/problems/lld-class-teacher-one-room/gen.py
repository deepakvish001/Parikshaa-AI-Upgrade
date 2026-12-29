import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind == "large"
T = [f"t{i}" for i in range(50)] if big else ["anita", "bose", "charu", "das"]
R = [f"r{i}" for i in range(40)] if big else ["6a", "6b", "7a"]
rows = []
while len(rows) < q:
    t, r, x = rng.choice(T), rng.choice(R), rng.random()
    if x < 0.25:
        rows.append(f"take {t} {r}")
    elif x < 0.5:
        rows.append(f"assign {r} {t}")
    elif x < 0.56:
        rows.append(f"leave {t}")
    elif x < 0.62:
        rows.append(f"clear {r}")
    elif kind == "all":
        rows += [f"room {t}" for t in T] + [f"teacher {r}" for r in R]
    else:
        rows.append(rng.choice([f"room {t}", f"teacher {r}"]))
rows = rows[:q]
print(q)
print("\n".join(rows))
