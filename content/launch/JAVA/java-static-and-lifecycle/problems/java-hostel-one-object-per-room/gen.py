import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
few = [rng.randint(1, 200) for _ in range(3)]
edge = [0, 1, 200, 201, 300]


def room():
    if kind == "few":
        return rng.choice(few)
    if kind == "edge":
        return rng.choice(edge)
    if kind == "wide":
        return rng.randint(0, 300)
    return rng.randint(1, 4)


print(q)
for i in range(q):
    r = rng.randint(1, 10)
    if r <= 6:
        print("knock", room())
    elif r <= 8:
        a = room()
        print("same", a, a if rng.randint(1, 2) == 1 else room())
    else:
        print("made")
