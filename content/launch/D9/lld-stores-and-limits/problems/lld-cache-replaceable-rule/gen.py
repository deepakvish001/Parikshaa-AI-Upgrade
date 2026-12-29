import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
large = kind == "large"
kinds = ["oldest", "recent", "used", "longest"]
if kind in kinds:
    kinds = [kind, kind, kind, "longest"]
pool = [f"k{i}" for i in range(260)] if large else ["tea", "dal", "rice", "milk", "sugar", "salt", "oil", "ghee"][:rng.randint(5, 8)]
names = ["c1", "c2"]
rows = [f"cache {n} {rng.randint(100, 200) if large else rng.randint(2, 4)} {rng.choice(kinds)}" for n in names]
while len(rows) < q - 1:
    n = "c1" if rng.random() < 0.65 else "c2"
    k = rng.choice(pool) if not large or rng.random() < 0.5 else rng.choice(pool[:60])
    x = rng.random()
    if x < (0.6 if large else 0.42):
        rows.append(f"put {n} {k} {rng.randint(1, 99)}")
    elif x < 0.7:
        rows.append(f"get {n} {k}")
    elif x < 0.79:
        rows.append(f"remove {n} {k}")
    elif x < (0.8 if large else 0.86):
        rows.append(f"keys {n}")
    elif x < (0.81 if large else 0.91):
        rows.append(f"resize {n} {rng.randint(80, 200) if large else rng.randint(1, 5)}")
    elif x < (0.82 if large else 0.95):
        rows.append(f"rule {n} {rng.choice(kinds)}")
    elif x < 0.99:
        rows.append("calls") if not large else rows.append(f"get {n} {k}")
rows.append("calls")
print(q)
print("\n".join(rows))
