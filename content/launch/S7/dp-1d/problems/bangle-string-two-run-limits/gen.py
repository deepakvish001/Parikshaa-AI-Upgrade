import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n a b
n, a, b = A[1], A[2], A[3]
print(n, min(a, n), min(b, n))
