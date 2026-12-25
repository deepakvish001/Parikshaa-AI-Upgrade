import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("exact", "largest", "unsorted"):
    print(A[2])
elif kind == "square":
    print(A[2] ** 2 + A[3])
elif kind == "cube":
    print(A[2] ** 3 + A[3])
elif kind == "overflow":
    print(rng.randint(A[2], A[3]))
else:
    print(rng.randint(A[2], A[3]))
