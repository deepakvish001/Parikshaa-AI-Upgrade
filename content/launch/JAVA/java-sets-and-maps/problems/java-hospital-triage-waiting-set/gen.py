import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "deep":
    half = q // 2
    for i in range(half):
        print("add", "p%d" % i, rng.randint(1, 500))
    for i in range(q - half):
        print("gentle", 100000)
else:
    top = {"same": 1, "two": 2, "few": 5, "mix": 20, "wide": 100000}[kind]
    made = 0
    for i in range(q):
        roll = rng.randint(1, 100)
        if roll <= 40 or made == 0:
            made += 1
            print("add", "p%d" % made, rng.randint(1, top))
        elif roll <= 60:
            print("change", "p%d" % rng.randint(max(1, made - 20), made + 1), rng.randint(1, top))
        elif roll <= 68:
            print("leave", "p%d" % rng.randint(max(1, made - 20), made + 1))
        elif roll <= 84:
            print("next")
        else:
            print("gentle", rng.randint(1, min(top + 1, 100000)))
