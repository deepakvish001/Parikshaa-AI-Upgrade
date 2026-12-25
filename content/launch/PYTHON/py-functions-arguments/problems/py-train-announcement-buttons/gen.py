import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
start = 0 if kind == "nodelay" else rng.randint(0, 600)
print(n, q, start)
for i in range(n):
    name = "A" if kind == "same" else "".join(rng.choice("ABCXYZ019") for _ in range(rng.randint(1, 8)))
    minute = rng.choice([0, 1439]) if kind == "ends" else rng.randint(0, 1439)
    print(name, minute)
for _ in range(q):
    p = {"calls": 0.0, "nodelay": 0.0, "delays": 0.6}.get(kind, 0.25)
    if rng.random() < p:
        print("delay", rng.choice([0, 600]) if kind == "ends" else rng.randint(0, 600))
    else:
        print("call", 1 if kind == "first" else rng.randint(1, n))
