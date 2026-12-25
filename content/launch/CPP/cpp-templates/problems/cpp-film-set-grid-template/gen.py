import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
def value():
    if kind == "big":
        return rng.choice([1000000, 999999, 900000])
    if kind == "zero":
        return rng.choice([0, 0, 1])
    return rng.randint(0, 9)
def setter():
    t = rng.choice(["Q", "Q", "P", "S"])
    if t == "S":
        w = "".join(rng.choice("abc") for _ in range(rng.randint(1, 8)))
        return "S %d %d %s" % (rng.randrange(2), rng.randrange(3), w)
    r, c = (3, 4) if t == "Q" else (4, 2)
    return "%s %d %d %d" % (t, rng.randrange(r), rng.randrange(c), value())
prints = ["COST", "NEED", "CALL", "SPEND"]
for i in range(q):
    if i == q - 1 or rng.randint(1, 100) <= (8 if q > 100 else 35):
        print(rng.choice(prints))
    else:
        print(setter())
