import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]
print(k, q)
for i in range(q - 1):
    x = rng.random()
    if kind == "balls":
        x = 0.1
    if x < 0.6:
        print("B", 6 if kind == "six" else rng.randint(0, 6))
    elif x < (0.8 if kind == "resets" else 0.63):
        print("R")
    else:
        print("S")
print("S")
