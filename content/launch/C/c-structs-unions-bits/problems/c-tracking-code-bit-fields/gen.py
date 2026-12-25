import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
if kind == "zero":
    print(q, 0, 0, 0, 0, 0)
elif kind == "full":
    print(q, 7, 1, 1, 1048575, 127)
else:
    print(q, rng.randint(0, 7), rng.randint(0, 1), rng.randint(0, 1), rng.randint(0, 1048575), rng.randint(0, 127))
ops = {"grams": "GGGE", "flags": "EEIT", "zone": "ZZG"}.get(kind, "TZIGE")
for _ in range(q):
    op = rng.choice(ops)
    if kind == "small":
        v = rng.randint(0, 9)
    elif kind in ("full", "grams"):
        v = rng.choice([1, 1048575, 1048576, 1000000000, rng.randint(0, 1000000)])
    else:
        v = rng.choice([rng.randint(0, 200), rng.randint(0, 1000000000)])
    print(op, v)
