import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
pool = ["letter", "parcel", "speed", "post", "registered", "book", "moneyorder", "air", "gift", "sample", "constructor", "magazine", "bulk", "express", "card", "cod", "stamp", "seal", "tube", "crate", "pin", "bag", "film", "map"]
if kind in ("zero", "none", "few", "inherit"):
    pool = pool[:5] + ["constructor"]
base = rng.randint(1, 1000)
def val():
    if kind == "zero" and rng.randint(1, 100) <= 60:
        return 0
    if kind == "none" and rng.randint(1, 100) <= 60:
        return "none"
    return rng.choice([0, "none", 10**6, rng.randint(1, 500), rng.randint(1, 500)])
start = rng.sample(pool, min(m, len(pool)))
print(base, len(start), q)
for name in start:
    where = "h" if kind == "inherit" or rng.randint(1, 100) <= 50 else "b"
    print(where, name, val())
for _ in range(q):
    name = rng.choice(pool)
    op = rng.choice(["get", "get", "get", "get", "set", "head", "del", "has"])
    if kind == "miss" and rng.randint(1, 100) <= 60:
        print("get", name)
    elif op in ("set", "head"):
        print(op, name, val())
    else:
        print(op, name)
