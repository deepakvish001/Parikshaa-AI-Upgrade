import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t = A[1]
m = A[2]
kind = A[3]
print(t)
for i in range(t):
    if kind == "blank":
        s = "".join(rng.choice(" ,") for _ in range(rng.randint(0, m)))
    elif kind == "spaced":
        s = "".join(rng.choice("ab  ,") for _ in range(rng.randint(0, m)))
    elif kind == "tight":
        s = "".join(rng.choice("Abc,") for _ in range(rng.randint(0, m)))
    elif kind == "long":
        s = ",".join(["a"] * 101)[:m]
    else:
        s = "".join(rng.choice("Raviom   ,,") for _ in range(rng.randint(0, m)))
    if i == t - 1 and s.strip(" ") == "":
        s = ","
    print(s)
