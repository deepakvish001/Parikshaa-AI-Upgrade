import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

cap = min(A[1], 1000)
total = rng.randint(1, cap)
boys = rng.randint(0, total)
print(total, boys, rng.randint(0, total - boys))
