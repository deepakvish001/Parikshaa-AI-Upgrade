import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 1:
    if A[1] == 'top':
        print(1000, 0, 50)
    else:
        n = rng.randint(10, 20)
        d = rng.randint(20, 50)
        print(rng.randint(n * d, 1000), n, d)
else:
    n = rng.randint(1, 9)
    d = rng.randint(2, 30)
    print(rng.randint(n * d, 400), n, d)
