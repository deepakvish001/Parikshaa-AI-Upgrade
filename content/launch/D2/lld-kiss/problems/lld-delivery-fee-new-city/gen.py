import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["pune", "nashik", "goa", "indore", "surat", "kochi"]
if kind == "large":
    names += [f"city-{i}" for i in range(60)]
rows = []
known = {}
for _ in range(q):
    d = rng.choice("12")
    c = rng.choice(names)
    if rng.random() < (0.35 if kind == "open" else 0.2):
        a = [rng.randint(0, 100), rng.randint(0, 100), rng.randint(1, 100), rng.randint(1, 10000)] if kind == "large" else [rng.randint(0, 40), rng.randint(0, 9), rng.randint(1, 15), rng.randint(50, 700)]
        rows.append(f"open {d} {c} " + " ".join(map(str, a)))
        known.setdefault(c, a)
    else:
        m, f = known.get(c, [0, 0, 10, 450])[2:]
        total = rng.choice([98, 99, f, max(1, f - 1), rng.randint(1, 900), rng.randint(1, 10000)])
        km = rng.choice([m, min(100, m + 1), rng.randint(1, 16), rng.randint(1, 100)])
        rows.append(f"fee {d} {c} {total} {km}")
print(q)
print("\n".join(rows))
