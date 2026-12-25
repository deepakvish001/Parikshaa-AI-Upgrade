import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top = A[1]
print(rng.randint(1, min(1000, top)), rng.randint(0, min(100000, top)), rng.randint(1, min(10000, top)), rng.randint(0, top))
