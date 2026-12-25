import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def shots():
    if kind in ("full", "deep"):
        return [0, 1, 2, 3, 4, 5, 6]
    if kind == "sparse":
        return rng.sample([4, 6, 5], rng.randint(1, 2))
    return rng.sample(range(7), rng.randint(1, 4))
a = shots()
b = list(a) if kind == "same" else shots()
print(len(a), *a)
print(len(b), *b)
print(q)
for i in range(q):
    who = rng.randint(1, 2)
    if kind == "deep":
        print(who, 60, 360 - (i % 40) * 3)
    elif kind == "full":
        print(who, rng.randint(30, 60), rng.randint(60, 360))
    elif kind == "glue":
        x, y = rng.choice([(1, 12), (11, 2), (1, 23), (12, 3), (2, 11), (21, 1)])
        print(who, x, y)
    elif kind == "sparse":
        print(who, rng.randint(0, 12), rng.randint(0, 60))
    else:
        print(who, rng.randint(0, 6), rng.randint(0, 20))
