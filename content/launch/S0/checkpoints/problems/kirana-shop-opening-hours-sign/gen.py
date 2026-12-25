import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

a, b = sorted(rng.sample(range(1, 24), 2))
print(a, b)
