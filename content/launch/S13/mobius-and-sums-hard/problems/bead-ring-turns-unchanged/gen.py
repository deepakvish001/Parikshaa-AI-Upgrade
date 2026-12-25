import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "random":
    print(rng.randint(A[2], A[3]), rng.randint(1, A[4]))
elif kind == "square":
    print(A[2] ** 2 + A[3], rng.randint(2, 10**18))
elif kind == "residue":
    # k leaves the remainder A[3] modulo the prime
    print(A[2], (A[4] * 1000000007) + A[3])
else:
    print(A[2], A[3])
