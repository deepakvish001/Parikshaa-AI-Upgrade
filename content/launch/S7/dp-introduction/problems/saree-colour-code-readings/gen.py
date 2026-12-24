import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, digits = A[1], str(A[2])
print("".join(rng.choice(digits) for _ in range(n)))
