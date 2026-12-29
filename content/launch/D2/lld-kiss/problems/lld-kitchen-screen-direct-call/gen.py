import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["north", "south"] if kind != "one" else ["north"]
if kind == "large":
    names += [f"k{i}" for i in range(12)]
dishes = ["dosa", "idli", "paratha", "poha", "thali"]
rows = []
state = {}
while len(rows) < q:
    n = rng.choice(names)
    if n not in state or (rng.random() < 0.02 and len(rows) < q - 1):
        state[n] = [0, set(), True]
        rows.append(f"kitchen {n}")
        continue
    s = state[n]
    x = rng.random()
    if x < 0.14 and len(rows) < q - 1:
        s[2] = rng.random() < 0.5
        rows.append(f"look {n} {'yes' if s[2] else 'no'}")
    elif x < (0.38 if kind != "large" else 0.5):
        s[0] += 1
        s[1].add(s[0])
        rows.append(f"order {n} {rng.choice(dishes)}")
    elif x < 0.88:
        k = rng.choice(sorted(s[1])) if s[1] and rng.random() < 0.8 else rng.randint(1, s[0] + 2)
        c = "ready" if rng.random() < 0.65 else "cancel"
        if c == "cancel" or s[2]:
            s[1].discard(k)
        rows.append(f"{c} {n} {k}")
    else:
        rows.append(f"open {n}")
if rows[-1].startswith("kitchen"):
    rows[-1] = f"open {rows[0].split()[1]}"
print(q)
print("\n".join(rows))
