import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    print(rng.randint(1, A[2]), rng.randint(1, A[3]), rng.randint(1, A[3]))
elif kind == "odd":
    print(rng.randint(4, A[2]), 2 * rng.randint(0, A[3]) + 1, 2 * rng.randint(0, A[3]) + 1)
else:
    # n is given, s and r up to a limit
    print(A[2], rng.randint(max(1, A[3] // 2), A[3]), rng.randint(max(1, A[4] // 2), A[4]))
