import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind, top = A[1], A[2], A[3]
word = lambda: "".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 8)))
print(q, word(), word())
for _ in range(q):
    p = 1 if kind == "one" else rng.randint(1, 2)
    op = rng.choice("RMMD")
    if kind == "marks":
        op = "M"
    elif kind == "rings":
        op = rng.choice("RRD")
    if op == "M":
        print(op, p, 1 if kind == "same" else rng.randint(1, top))
    else:
        print(op, p)
