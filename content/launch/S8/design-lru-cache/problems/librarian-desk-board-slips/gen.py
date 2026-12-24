import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 50000
    print(25000, q)
    for i in range(25000):
        print("W", i + 1, rng.randint(1, 10**5))
    for i in range(q - 25000 - 1):
        print("L", rng.randint(30000, 10**5))
    print("L", 1)
else:
    cap, q, keys = A[2], A[3], A[4]
    print(cap, q)
    for i in range(q - 1):
        if rng.random() < 0.5:
            print("L", rng.randint(1, keys))
        else:
            print("W", rng.randint(1, keys), rng.randint(1, 10**5))
    print("L", rng.randint(1, keys))
