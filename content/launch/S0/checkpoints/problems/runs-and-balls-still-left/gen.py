import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 1:
    if A[1] == 'top':
        print(300, 0, 20, 0)
    else:
        t = rng.randint(200, 300)
        print(t, rng.randint(0, t - 1), 20, rng.randint(0, 120))
else:
    t = rng.randint(20, 180)
    o = rng.randint(2, 20)
    print(t, rng.randint(0, t - 1), o, rng.randint(1, 6 * o))
