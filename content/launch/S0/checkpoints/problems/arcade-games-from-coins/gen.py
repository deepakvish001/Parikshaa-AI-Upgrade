import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 1:
    if A[1] == 'top':
        print(500, 1)
    else:
        print(rng.randint(300, 500), rng.randint(2, 25))
else:
    print(rng.randint(5, 120), rng.randint(2, 15))
