import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
parts = ["wind", "temp", "rain", "sun", "dust", "fog"][: 3 if kind == "few" else 6]
names = ["t1", "t2", "t3", "s1", "s2"]
top = 1000 if kind == "large" else 3
rows = [("tape " if n[0] == "t" else "screen ") + n for n in names]
def some():
    chosen = rng.sample(parts, rng.randint(1, len(parts)))
    return chosen
for n in names:
    p = some()
    rows.append(f"subscribe {n} {len(p)} " + " ".join(p))
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.14:
        p = some()
        rows.append(f"subscribe {rng.choice(names)} {len(p)} " + " ".join(p))
    elif x < 0.34:
        p = some()
        rows.append(f"unsubscribe {rng.choice(names)} {len(p)} " + " ".join(p))
    elif x < 0.85:
        p = some()
        rows.append(f"measure {len(p)} " + " ".join(f"{w} {rng.randint(0, top)}" for w in p))
    else:
        rows.append("show " + rng.choice(["s1", "s2"]))
rows = rows[:q - 1] + ["show s1"]
print(q)
print("\n".join(rows))
