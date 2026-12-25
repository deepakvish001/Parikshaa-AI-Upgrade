import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    t = {"fare": "F", "seat": "S", "help": "H", "bad": rng.choice("FS")}.get(kind) or rng.choice("FFSSH")
    if t == "H":
        print("H", rng.choice("FS"))
    elif t == "F":
        km = rng.randint(-100, -1) if kind == "bad" else 0 if kind == "zero" else rng.randint(-3, 5) if kind == "small" else rng.randint(-100, 1000)
        print("F", km)
    else:
        if kind == "bad":
            r, c = 0, rng.randint(0, 4)
        elif kind == "zero":
            r, c = rng.randint(0, 2), rng.randint(0, 1)
        else:
            r, c = rng.randint(0 if kind != "seat" else 1, 20), rng.randint(0, 4)
        print("S", r, c)
