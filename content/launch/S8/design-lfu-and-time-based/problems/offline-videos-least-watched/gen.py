import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 50000
    print(25000, q)
    for i in range(q):
        print("D", i + 1, i % 1000)
else:
    slots, q, keys = A[2], A[3], A[4]
    print(slots, q)
    for i in range(q):
        if rng.random() < 0.55:
            print("D", rng.randint(1, keys), rng.randint(0, 99))
        else:
            print("R", rng.randint(1, keys))
