import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, digits, lo, hi = A[1], str(A[2]), A[3], A[4]
print(lo, hi)
print("".join(rng.choice(digits) for _ in range(n)))
