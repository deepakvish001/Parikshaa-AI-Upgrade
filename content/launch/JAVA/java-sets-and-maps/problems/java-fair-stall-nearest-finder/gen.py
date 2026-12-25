import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "far":
    half = q // 2
    for i in range(half):
        print("open", 1000 + i * 7 % 30011, "s%d" % (i % 1000))
    for i in range(q - half):
        print("find", 900000 + i % 1000, rng.choice([0, 1000000]))
else:
    top = {"tiny": 6, "tie": 12, "same": 3, "big": 1000000, "mix": 30, "few": 20}[kind]
    for _ in range(q):
        roll = rng.randint(1, 100)
        shut = 35 if kind == "few" else 15
        if roll <= 40:
            p = rng.randint(0, top)
            if kind == "tie":
                p = p // 2 * 2
            print("open", p, "s%d" % rng.randint(1, 99))
        elif roll <= 40 + shut:
            print("close", rng.randint(0, top))
        else:
            print("find", rng.randint(0, top), rng.choice([0, 1, 2, top, rng.randint(0, top)]))
