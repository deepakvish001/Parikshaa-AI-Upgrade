import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "random":
    print(rng.randint(A[2], A[3]), rng.randint(1, A[4]), rng.randint(1, A[5]))
elif kind == "multiple":
    # p + q divides n, and the quotient A[2] has no square divisor
    p, q = rng.randint(1, A[3]), rng.randint(1, A[3])
    print((p + q) * A[2], p, q)
else:
    print(A[2], A[3], A[4])
