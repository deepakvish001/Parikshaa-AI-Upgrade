import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("small", "sameratio", "samet", "samew", "two"):
    n = rng.randint(1, 6)
else:
    n = 200
print(n)
for i in range(n):
    if kind == "small":
        t, w = rng.randint(1, 8), rng.randint(1, 8)
    elif kind == "sameratio":
        t = rng.randint(1, 5)
        w = 3 * t
    elif kind == "samet":
        t, w = 4, rng.randint(1, 30)
    elif kind == "samew":
        t, w = rng.randint(1, 30), 5
    elif kind == "two":
        t, w = rng.choice([1, 50]), rng.choice([1, 1000])
    elif kind == "max":
        t, w = 50, 1000
    elif kind == "maxt":
        t, w = 50, rng.randint(1, 1000)
    elif kind == "heavy":
        t = rng.randint(40, 50)
        w = rng.randint(900, 1000)
    elif kind == "mix":
        t, w = (50, 1000) if i % 2 else (1, 1)
    else:
        t, w = rng.randint(1, 50), rng.randint(1, 1000)
    print(t, w)
