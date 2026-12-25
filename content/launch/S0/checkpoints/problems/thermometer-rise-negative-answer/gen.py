import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

a, b = sorted([rng.randint(0, min(A[1], 55)), rng.randint(0, min(A[1], 55))])
print(a, b)
