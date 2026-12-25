import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t = {"tiny": rng.randint(1, 5), "neg": 6, "tie": 5, "empty": 7, "big": 1000, "one": 1}[kind]
print(t)
for _ in range(t):
    k = 50 if kind == "big" else 50000 if kind == "one" else rng.randint(0, 1) if kind == "empty" else rng.randint(0, 6)
    print(k)
    for _ in range(k):
        name = "".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 8)))
        if kind == "neg":
            s = rng.randint(-4, -1)
        elif kind == "tie":
            s = rng.randint(1, 2)
        elif kind in ("big", "one"):
            s = rng.randint(-1000, 1000)
        else:
            s = rng.randint(-3, 3)
        print(name, s)
