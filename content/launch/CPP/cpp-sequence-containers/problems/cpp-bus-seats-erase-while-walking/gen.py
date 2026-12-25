import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
stops = {"one": 1, "two": 2, "many": 100}.get(kind, 4)
print(q)
t = 0
for i in range(q):
    if kind == "bulk":
        halt = i == q - 1
    elif kind == "halts":
        halt = rng.randint(1, 100) <= 75
    else:
        halt = rng.randint(1, 100) <= 30
    if halt:
        print(2, 1 if kind == "bulk" else rng.randint(1, stops))
    else:
        t += 1
        print(1, t if kind != "big" else 1000000 - t, 1 if kind == "bulk" else rng.randint(1, stops))
