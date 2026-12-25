import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    t = {"plates": "P", "curry": "C", "empty": "C", "ask": "S"}.get(kind) or rng.choice("PPCCS")
    roll = rng.randint(1, 3 if kind == "same" else 1000)
    if t == "P":
        print("P", roll)
    elif t == "C":
        spoons = 0 if kind == "empty" else rng.randint(0, 1 if kind == "same" else 5)
        print("C", roll, spoons)
    else:
        print("S")
