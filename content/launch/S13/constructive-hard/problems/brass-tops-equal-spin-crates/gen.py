import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, a, d = A[1], A[2], A[3]
print(k, a or rng.randint(1, 10**6), d or rng.randint(1, 100))
