import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    n, q = 2000, 50000
    print(n, q)
    for i in range(q):
        print("P", 1, i % n + 1, 1 + (i // n) % 2)
else:
    n, q, liftpct = A[2], A[3], A[4]
    print(n, q)
    for i in range(q):
        r, c = rng.randint(1, n), rng.randint(1, n)
        if rng.randrange(100) < liftpct:
            print("L", r, c)
        else:
            print("P", r, c, 1 if rng.random() < 0.7 else 2)
