import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 1:
    if A[1] == 'top':
        print(40, 12, 11)
    else:
        print(rng.randint(25, 39), rng.randint(6, 12), rng.randint(1, 11))
else:
    print(rng.randint(1, 9), rng.randint(3, 12), rng.randint(0, 11))
