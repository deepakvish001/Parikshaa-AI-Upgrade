import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 50000
    print(q)
    for i in range(q // 2):
        print("A", i + 1, rng.randint(1, 1000))
    for i in range(q // 2):
        print("A", rng.randint(1, q // 2), rng.choice((-1, 1)) * rng.randint(1, 1000))
else:
    q, riders, top, pct = A[2], A[3], A[4], A[5]
    print(q)
    for i in range(q):
        r = rng.randint(1, riders)
        if rng.randrange(100) < pct:
            print("L", r)
        else:
            print("A", r, rng.choice((-1, 1, 1)) * rng.randint(1, top))
