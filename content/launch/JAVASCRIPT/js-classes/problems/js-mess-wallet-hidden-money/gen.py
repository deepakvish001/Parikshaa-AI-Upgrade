import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
def amount():
    if kind == "big":
        return 1000000
    if kind == "neg":
        return rng.randint(-5, 3)
    return rng.choice([rng.randint(1, 10), rng.randint(1, 10), 0, -3])
for _ in range(q):
    if kind == "honest":
        c = rng.choice(["add", "pay", "give", "show"])
    elif kind == "scrib":
        c = rng.choice(["add", "scribble", "scribble", "show", "pay"])
    else:
        c = rng.choice(["add", "add", "pay", "give", "scribble", "show"])
    i = rng.randint(1, n)
    if c == "show":
        print(c, i)
    elif c == "give":
        print(c, i, rng.randint(1, n), amount())
    else:
        print(c, i, amount())
