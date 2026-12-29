import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
ids = []
most = 300 if kind == "large" else 8
words = ["mess", "rules", "fees", "sports", "exams"]
if kind == "chain":
    most = q // 6
while len(rows) < q - 1:
    x = rng.random()
    if len(ids) < 2 or (x < 0.18 and len(ids) < most) or (kind == "chain" and len(ids) < most):
        id = f"p{len(ids) + 1}"
        if kind == "chain":
            parent = ids[-1] if ids and rng.random() < 0.8 else "-"
        else:
            parent = rng.choice(ids) if ids and rng.random() < 0.8 else "-"
        rows.append(f"page {id} {parent} {rng.choice(words)}")
        ids.append(id)
        continue
    id = rng.choice(ids)
    if x < 0.3:
        rows.append(f"title {id} {rng.choice(words)}")
    elif x < 0.52:
        rows.append(f"new {id}")
    elif x < 0.64:
        rows.append(f"change {id}")
    elif x < 0.84:
        rows.append(f"remove {id}")
    elif x < 0.86:
        rows.append("rollback")
    elif x < 0.9:
        rows.append(f"use {rng.randint(1, 2)}")
    elif x < 0.93:
        rows.append("written")
    elif kind in ("small", "mix") or rng.random() < 0.15:
        rows.append("commit")
rows.append("commit")
print(q)
print("\n".join(rows))
