import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
print(n, k)
for i in range(n):
    number = i + 1
    wear = rng.randint(0, 900)
    minutes = rng.randint(1, 100)
    if kind == "jam":
        wear = rng.randint(850, 1000)
    elif kind == "repeat":
        number = rng.randint(1, 3)
        wear = rng.randint(0, 1000)
    elif kind == "reverse":
        minutes = max(1, 100 - i * 100 // n)
    elif kind == "mix":
        wear = rng.randint(0, 1000)
    elif kind == "edge":
        wear = rng.choice([0, 500, 501, 900, 901, 1000])
    print(number, wear, minutes)
