import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
roles = ["viewer", "editor", "boss", "guest"]
acts = ["read", "write", "clear"]
people = ["asha", "ravi", "meena"]
parts = ["jan", "feb", "mar"]
rows = []
for p in people:
    rows.append(f"user {p} {rng.choice(roles)}")
for r in roles[:3]:
    for a in acts:
        if rng.random() < 0.6:
            rows.append(f"allow {r} {a}")
change = 0.45 if kind == "change" else 0.2
while len(rows) < q - 2:
    p, rep, s = rng.choice(people), rng.choice(["sales", "sales", "salary"]), rng.choice(parts)
    if rng.random() < change:
        k = rng.random()
        if k < 0.4:
            rows.append(f"user {p} {rng.choice(roles)}")
        else:
            rows.append(f"{'allow' if k < 0.72 else 'forbid'} {rng.choice(roles)} {rng.choice(acts)}")
        continue
    k = rng.choice(["read", "read", "write", "write", "clear", "clear", "title", "can", "lend", "log"])
    if k == "read" or k == "clear":
        rows.append(f"{k} {p} {rep} {s}")
    elif k == "write":
        rows.append(f"write {p} {rep} {s} {rng.randint(1, 99)}")
    elif k == "title":
        rows.append(f"title {p} {rep}")
    elif k == "can":
        rows.append(f"can {rng.choice(roles + ['cook'])} {rng.choice(acts)}")
    elif k == "lend":
        rows.append(f"lend {p} {rng.choice(people)} {rep} {s}")
    else:
        rows.append(f"log {rep}")
rows = rows[: q - 2] + ["log sales", "log salary"]
print(q)
print("\n".join(rows))
