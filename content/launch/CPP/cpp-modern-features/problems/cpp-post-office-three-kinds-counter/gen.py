import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
def item():
    t = rng.choice("LPM")
    if kind == "money": t = "M"
    if kind == "parcel": t = "P"
    big = kind in ("big", "money", "parcel")
    if t == "L":
        g = rng.choice([1, 19, 20, 21, 40, 2000]) if not big else rng.randint(1000, 2000)
        return f"L {g}"
    if t == "P":
        g = rng.choice([1, 499, 500, 501, 1000]) if not big else rng.randint(20000, 30000)
        return f"P {g} {rng.randint(0, 1)}"
    r = rng.choice([1, 100, 500, 501, 600, 999]) if not big else rng.randint(900000000, 1000000000)
    return f"M {r}"
n = rng.randint(1, A[1]) if kind == "mix" else A[1]
q = A[2]
out = [f"{n} {q}"] + [item() for _ in range(n)]
for i in range(q):
    w = {"back": "fee back back back total", "total": "total put"}.get(kind, "fee back put total fee back").split()
    c = rng.choice(w)
    k = rng.randint(1, n)
    if c == "total": out.append("total")
    elif c == "put": out.append(f"put {k} {item()}")
    else: out.append(f"{c} {k}")
print("\n".join(out))
