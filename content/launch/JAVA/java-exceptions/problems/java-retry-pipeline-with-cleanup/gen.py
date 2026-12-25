import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    s = rng.randint(1, 10 if kind in ("long", "clean", "late", "max") else 4)
    if kind == "max":
        s = 10
    limit = 5 if kind == "max" else rng.randint(1, 1 if kind == "one" else 5)
    words = []
    for i in range(s):
        n = rng.randint(1, 6)
        if kind == "clean":
            w = "".join(rng.choice("ooooog") for _ in range(n))
        elif kind == "max":
            w = "".join(rng.choice("gjb") for _ in range(4)) + "o"
        elif kind == "late":
            w = "x" if i == s - 1 else "o"
        elif kind == "both":
            w = "b" * n
        elif kind == "jam":
            w = "j" * rng.randint(1, 5) + "o"
        else:
            w = "".join(rng.choice("ooogjbx" if kind == "mix" else "oooogjb") for _ in range(n))
        words.append(w)
    print(s, limit, *words)
