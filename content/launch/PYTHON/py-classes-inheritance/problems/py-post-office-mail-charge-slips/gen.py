import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
def w():
    if kind == "edges":
        return rng.choice([1, 19, 20, 21, 40, 499, 500, 501, 1000, 1001, 100000])
    if kind == "big":
        return rng.randint(99000, 100000)
    return rng.randint(1, 1500)
for _ in range(q):
    t = rng.choice(["L", "P", "L", "P", "F", "BASE", "NOKIND", "NOCHARGE"])
    if t in ("L", "P"):
        print(t, w(), rng.randint(0, 1))
    elif t == "F":
        print(t, rng.choice([0, rng.randint(0, 100000)]), rng.randint(0, 1))
    else:
        print(t)
