import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "crowd":
    half = q // 2
    for i in range(half):
        print("add", "p%d" % i, rng.randint(1, 50))
    for i in range(q - half):
        print("top")
else:
    people, span = {"tiny": (3, 2), "ties": (8, 1), "mix": (10, 5), "big": (20000, 10000), "few": (5, 3)}[kind]
    for _ in range(q):
        roll = rng.randint(1, 100)
        name = "p%d" % rng.randint(1, people)
        if roll <= 45:
            print("add", name, rng.randint(-span, span))
        elif roll <= 60:
            print("remove", name)
        elif roll <= 80:
            print("top")
        else:
            print("above", name)
