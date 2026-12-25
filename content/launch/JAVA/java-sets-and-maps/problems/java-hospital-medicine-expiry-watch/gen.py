import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "keep":
    half = q // 2
    for i in range(half):
        print("add", 1000 + i * 7 % 30011, rng.randint(1, 1000000))
    for i in range(q - half):
        print("discard", rng.randint(1, 1000))
elif kind == "heavy":
    for i in range(q):
        if i % 100 == 99:
            print("discard", 1000000)
        else:
            print("add", rng.randint(1, 3), 1000000)
else:
    top = {"tiny": 5, "mix": 20, "rise": 40, "big": 1000000}[kind]
    made = 0
    for i in range(q):
        roll = rng.randint(1, 100)
        base = min(top - 3, i * top // (q * 2)) if kind == "rise" else 0
        d = rng.randint(max(1, base), top)
        if roll <= 40:
            print("add", d, rng.choice([1, 2, 1000000]))
        elif roll <= 55:
            print("discard", rng.randint(max(1, base), max(1, base + top // 3)))
        elif roll <= 70 or made == 0:
            print("watch", d)
            made += 1
        else:
            print("peek", rng.randint(1, made))
