import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
asked = 0
for k in range(q):
    r = rng.random()
    if kind == "heavy":
        op = "flip" if k % 2 == 0 else ("count" if k % 4 == 1 else "on")
        if k == q - 1:
            op = "count"
    elif kind == "flips":
        op = rng.choice(["flip", "flip", "flip", "count", "all", "any", "on", "off"])
    elif kind == "asks":
        op = rng.choice(["count", "all", "any", "on", "off", "flip"])
    elif kind == "full":
        op = rng.choice(["on", "on", "on", "all", "count", "flip", "any", "off"])
    elif kind == "repeat":
        op = rng.choice(["on", "on", "off", "off", "count", "flip"])
    else:
        op = rng.choice(["on", "off", "flip", "all", "any", "count"])
    if k == q - 1 and asked == 0:
        op = "count"
    if op in ("on", "off"):
        i = rng.randint(1, n)
        if kind == "repeat":
            i = rng.choice([1, n])
        print(op, i)
    else:
        print(op)
        if op != "flip":
            asked += 1
