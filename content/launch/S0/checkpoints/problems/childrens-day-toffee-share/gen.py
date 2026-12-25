import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

cap = A[1]
print(rng.randint(0, min(cap * 4, 10000)), rng.randint(1, min(cap, 100)))
