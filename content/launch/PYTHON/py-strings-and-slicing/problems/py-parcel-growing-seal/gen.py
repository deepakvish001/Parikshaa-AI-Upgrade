import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
low = "abcdefghijklmnopqrstuvwxyz"
pool = {"letters": low + low.upper(), "edge": "azAZ", "none": "0123456789 -.,!@[]{}_`"}.get(kind, low + low.upper() + "0123456789 -.,!@[]^_`{}")
print(q)
for _ in range(q):
    k = rng.randint(0, 30)
    if kind == "bigk":
        k = rng.choice([10**9, 10**9 - rng.randint(0, 50), rng.randint(0, 10**9)])
    if kind == "zero":
        k = 0
    n = rng.randint(1, 200 if kind in ("long", "bigk") else 12)
    s = " ".join("".join(rng.choice(pool + "  ") for _ in range(n)).split()) or "a"
    print(k)
    print(s)
