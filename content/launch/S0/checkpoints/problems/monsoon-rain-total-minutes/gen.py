import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

print(rng.randint(0, min(A[1], 24)), rng.randint(0, min(A[1] * 5, 59)))
