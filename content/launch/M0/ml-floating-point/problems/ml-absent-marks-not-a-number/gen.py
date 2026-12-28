import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "tall":
        n, d = size, 4
    elif kind == "wide":
        n, d = 4, size
    else:
        n, d = rng.randint(1, size), rng.randint(1, size)
    share = {"few": 0.1, "many": 0.7, "none": 0.0}.get(kind, 0.3)
    dead = {rng.randrange(d)} if kind in ("dead", "many") else set()
    out.append("%d %d" % (n, d))
    for _ in range(n):
        row = []
        for j in range(d):
            if j in dead or rng.random() < share:
                row.append(rng.choice(["nan", "inf", "-inf"]) if kind != "absent" else "nan")
            elif kind == "minus":
                row.append("%.2f" % rng.uniform(-1000, 1000))
            else:
                row.append("%.2f" % rng.choice([0, 100, rng.uniform(0, 100), rng.uniform(0, 100)]))
        out.append(" ".join(row))
print("\n".join(out))
