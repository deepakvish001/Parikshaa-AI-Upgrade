import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "random":
    print(rng.randint(A[2], A[3]))
elif kind == "power":
    print(A[2] ** A[3] + A[4])
else:
    print(A[2])
