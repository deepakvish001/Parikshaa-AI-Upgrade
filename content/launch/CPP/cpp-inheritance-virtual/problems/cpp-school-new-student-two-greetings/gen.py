import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for i in range(q):
    if kind == "same":
        print("asha", 5)
    else:
        L = 12 if kind == "long" else rng.randint(1, 12)
        name = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(L))
        g = {"low": 1, "high": 12}.get(kind, rng.randint(1, 12))
        print(name, g)
