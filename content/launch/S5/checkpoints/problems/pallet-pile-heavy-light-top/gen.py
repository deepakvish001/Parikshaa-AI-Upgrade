import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, hi, mode = A[1], A[2], A[3]
print(q)
if mode == "deep":
    half = q // 2
    for _ in range(half):
        print("put", rng.randint(1, hi))
    for _ in range(q - half):
        print(rng.choice(("heavy", "light")))
else:
    for i in range(q):
        if i == q - 1:
            print(rng.choice(("top", "heavy", "light")))
        elif rng.random() < 0.55:
            print("put", rng.randint(1, hi))
        else:
            print(rng.choice(("top", "heavy", "light")))
