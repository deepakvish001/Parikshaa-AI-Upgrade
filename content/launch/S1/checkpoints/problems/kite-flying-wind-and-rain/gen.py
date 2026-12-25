import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top = A[1]
low = rng.randint(0, top)
high = rng.randint(low, top)
print(rng.choice([rng.randint(0, top), low, high]), low, high, rng.choice([0, 0, 1]))
