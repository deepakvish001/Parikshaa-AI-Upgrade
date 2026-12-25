import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if A[1] == "between":
    print(rng.randint(A[2], A[3]))
elif A[1] == "cube":
    print(A[2] ** 3 + A[3])
else:
    print(A[2])
