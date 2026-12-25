import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
def val():
    if kind == "limits":
        return rng.choice([-10**6, 10**6, rng.randint(-10**6, 10**6)])
    return rng.randint(-9, 9)
pool = {"mix": "vfrpppp", "open": "p", "ready": "vfr", "late": "p", "mostly": "ppppppf", "limits": "p", "stuck": "p", "no": "p"}[kind]
chance = {"stuck": 0.8, "open": 0.3}.get(kind, 0.15)
rows = []
for i in range(n):
    k = rng.choice(pool)
    b = int(rng.random() < chance)
    rows.append(f"p {b}" if k == "p" else f"{k} {val()} {b}")
ev = []
if n:
    for j in range(q):
        if kind == "late" and j < q - 1:
            ev.append(None)
            continue
        i = rng.randint(1, n)
        h = "no" if (kind == "no" and j == 0) else rng.choice(["ok", "no"])
        ev.append(f"{i} {h} {val()}")
    if kind == "late" and ev:
        # earlier events repeat on jobs that are already settled
        rows[0] = f"r {val()} {int(rng.random() < chance)}"
        ev = [e if e else f"1 ok {val()}" for e in ev]
print(n, len(ev))
for r in rows:
    print(r)
for e in ev:
    print(e)
