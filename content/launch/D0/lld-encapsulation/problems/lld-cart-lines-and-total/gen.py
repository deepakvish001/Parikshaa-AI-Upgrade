import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["rice", "dal", "tea", "soap"]
if kind == "large":
    pool = [a + str(b) for a in ["rice", "dal", "tea", "soap"] for b in range(1, 11)]
top = 100000 if kind == "large" else 30
rows = []
while len(rows) < q - 3:
    x, n = rng.random(), rng.choice(pool)
    if x < 0.3:
        rows.append(f"add {n} {rng.randint(1, top)} {rng.choice([1, 2, 3, 5, 8, rng.randint(1, 30)])}")
    elif x < 0.4:
        rows.append(f"change {n} {rng.choice([0, 0, 1, 4, 20, 21, rng.randint(0, 30)])}")
    elif x < 0.45:
        rows.append(f"remove {n}")
    elif x < 0.6:
        rows.append("total")
    elif x < 0.75:
        rows.append("lines")
    elif x < 0.9:
        rows.append(f"edit {rng.randint(1, len(pool))} {rng.randint(0, 30)}")
    elif x < 0.92:
        rows.append("empty")
    else:
        rows.append("mine")
rows += ["mine", "total", "lines"]
print(q)
print("\n".join(rows))
