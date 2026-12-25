import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
def value(t):
    if t == "b":
        return rng.randint(0, 1) if kind != "true" else 1
    if t == "s":
        return "".join(rng.choice("abxz") for _ in range(12 if kind == "long" else rng.randint(1, 4)))
    lim = 2**31 if t == "i" else 2**63
    if kind == "zero":
        return rng.choice([0, 0, 10, -10, -1])
    if kind == "long":
        return rng.choice([-lim, lim - 1])
    return rng.choice([0, rng.randint(-99, 99), rng.randint(-lim, lim - 1), -lim, lim - 1, 10 ** rng.randint(1, 9)])
for _ in range(q):
    t = {"true": "b", "zero": rng.choice("il")}.get(kind) or rng.choice("ilbs")
    if rng.randint(1, 100) <= (60 if kind in ("long", "bags") else 30):
        k = 20 if kind in ("long", "bags") else rng.randint(0, 4)
        print("BAG", t, k, *[value(t) for _ in range(k)])
    else:
        print("ONE", t, value(t))
