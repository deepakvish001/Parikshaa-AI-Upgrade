import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["asha", "ravi", "joy", "meena", "tara", "imran"]
if kind == "large":
    pool = [a + b for a in ["an", "bi", "chi", "da", "esh"] for b in ["ka", "la", "mu", "ni", "ru", "tosh", "vi", "ya"]]
rows = []
while len(rows) < q - 2:
    x, n = rng.random(), rng.choice(pool)
    if x < (0.005 if kind == "large" else 0.03):
        rows.append("new")
    elif x < 0.3:
        rows.append(f"add {n}")
    elif x < 0.4:
        rows.append(f"remove {n}")
    elif x < 0.55:
        rows.append("names")
    elif x < 0.7:
        rows.append(f"write {n}")
    elif x < 0.8:
        rows.append("cut")
    elif x < 0.9:
        rows.append("mine")
    else:
        rows.append(f"roll {n}")
rows += ["mine", "names"]
print(q)
print("\n".join(rows))
