import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if A[1] == "random":
    print(rng.randint(A[2], A[3]), rng.randint(A[4], A[5]))
elif A[1] == "power":
    # n is a perfect power, plus or minus a little
    print(A[2], A[3] ** A[4] + A[5])
else:
    print(A[2], A[3])
