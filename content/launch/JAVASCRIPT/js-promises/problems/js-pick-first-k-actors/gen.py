import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
def val():
    if kind == "limits":
        return rng.choice([-10**6, 10**6, rng.randint(-10**6, 10**6)])
    return rng.randint(-9, 9)
pool = {"mix": "vfrpppp", "open": "p", "ready": "vfr", "none": "p", "half": "p", "limits": "vfrpp", "all": "p", "one": "p"}[kind]
rows = []
for i in range(n):
    c = rng.choice(pool)
    rows.append("p" if c == "p" else f"{c} {val()}")
if kind == "all":
    k = n
elif kind == "one":
    k = min(1, n)
elif kind == "half":
    k = n // 2 + rng.randint(0, 1)
else:
    k = rng.randint(0, n + 1) if rng.random() < 0.15 else rng.randint(min(1, n), max(min(1, n), (n + 1) // 2))
good = {"none": 0.15, "all": 0.97, "one": 0.2, "half": 0.55}.get(kind, 0.6)
ev = []
if n:
    order = [i + 1 for i, r in enumerate(rows) if r == "p"]
    rng.shuffle(order)
    for i in order[:q]:
        ev.append(f"{i} {'ok' if rng.random() < good else 'no'} {val()}")
    while len(ev) < q:
        ev.append(f"{rng.randint(1, n)} {'ok' if rng.random() < good else 'no'} {val()}")
print(n, len(ev), k)
for r in rows:
    print(r)
for e in ev:
    print(e)
