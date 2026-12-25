import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
print(kind if len(A) < 3 else rng.randint(kind, A[2]))
