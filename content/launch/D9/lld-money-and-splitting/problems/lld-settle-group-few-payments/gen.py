import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["asha", "bala", "charu", "dev", "esha", "farid"]
if kind == "large":
    pool += ["gita", "hari", "indu", "jatin", "kavya", "lal", "mira", "nitin"]
top = 1000000 if kind == "large" else 40
rows = ["group flat"]
rows += ["join " + n for n in pool[:-1]]
if kind == "first":
    rows.append("plan first")
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.06:
        rows.append("group " + rng.choice(["flat", "trip", "mess"]))
    elif x < 0.16:
        rows.append("join " + rng.choice(pool))
    elif x < 0.22:
        rows.append("leave " + rng.choice(pool))
    elif x < 0.44:
        k = rng.randint(1, min(len(pool), 7) if rng.random() < 0.5 else 2)
        names = rng.sample(pool[:-1] if rng.random() < 0.85 else pool, min(k, len(pool) - 1))
        if rng.random() < 0.06:
            names.append(names[0])
        rows.append(f"spend {rng.choice(pool)} {rng.randint(1, top)} {len(names)} {' '.join(names)}")
    elif x < 0.6:
        step = 5 if kind == "equal" else 1
        rows.append(f"pay {rng.choice(pool)} {rng.choice(pool)} {rng.randint(1, max(1, top // 4 // step)) * step}")
    elif x < 0.66:
        rows.append("plan " + rng.choice(["few", "first"] if kind != "equal" else ["few"]))
    elif x < 0.78:
        rows.append("suggest")
    elif x < 0.8 + (0 if kind in ("equal", "large") else 0.05):
        rows.append("settle")
    else:
        rows.append("balance " + rng.choice(pool))
rows.append("settle")
print(q)
print("\n".join(rows))
