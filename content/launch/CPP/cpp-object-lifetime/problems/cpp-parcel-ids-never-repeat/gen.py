import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
print(m, q)
for _ in range(q):
    c = rng.choice(["new", "new", "copy", "drop", "peek", "stats"])
    if kind == "churn":
        c = rng.choice(["new", "drop", "stats"])
    elif kind == "copies":
        c = rng.choice(["new", "copy", "copy", "peek", "drop"])
    elif kind == "looks":
        c = rng.choice(["new", "peek", "peek", "stats"])
    s, b = rng.randint(1, m), rng.randint(1, m)
    w = rng.randint(999990, 1000000) if kind == "big" else rng.randint(1, 9)
    if c == "new":
        print(c, s, w)
    elif c == "copy":
        print(c, s, b)
    elif c == "stats":
        print(c)
    else:
        print(c, s)
