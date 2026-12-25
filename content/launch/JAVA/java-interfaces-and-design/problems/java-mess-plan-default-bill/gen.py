import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, rate, kind = A[1], A[2], A[3]
print(n, rate)
for i in range(n):
    plan = "S" if kind == "scholar" else "R" if kind == "regular" else rng.choice("RS")
    if kind == "low":
        meals = rng.randint(0, 9)
    elif kind == "edge":
        meals = rng.choice([0, 9, 10, 11])
    elif kind == "big":
        meals = 90
    else:
        meals = rng.randint(0, 90)
    print(plan, meals)
