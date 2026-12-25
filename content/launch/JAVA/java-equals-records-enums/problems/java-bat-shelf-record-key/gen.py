import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["mrf", "sg", "ss", "kook", "gm", "sf", "ton", "sm"]
if kind == "one":
    names = ["mrf"]
if kind == "many":
    names = ["".join(rng.choice("abcdefgh") for _ in range(8)) for _ in range(q)]
sizes = 1 if kind == "same" else 7 if kind in ("many", "one") else 3
if kind in ("same", "sold"):
    names = names[:2]
print(q)
for _ in range(q):
    t = rng.choice([1, 2, 2, 2, 3] if kind == "sold" else [1, 1, 2, 3])
    b, s = rng.choice(names), rng.randint(1, sizes)
    if t == 1:
        print(1, b, s, 1000 if kind == "many" else rng.randint(1, 1 if kind == "sold" else 3))
    else:
        print(t, b, s)
