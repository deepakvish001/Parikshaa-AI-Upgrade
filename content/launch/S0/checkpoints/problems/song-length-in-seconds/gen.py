import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 1:
    if A[1] == 'top':
        print(20, 59)
    else:
        print(rng.randint(12, 19), rng.randint(0, 59))
else:
    print(rng.randint(1, 9), rng.randint(0, 59))
