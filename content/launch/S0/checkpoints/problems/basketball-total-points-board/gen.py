import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 1:
    lo = 50 if A[1] == 'top' else 30
    print(rng.randint(lo, 50), rng.randint(lo, 50), rng.randint(lo, 50))
else:
    print(rng.randint(0, 12), rng.randint(0, 9), rng.randint(0, 9))
