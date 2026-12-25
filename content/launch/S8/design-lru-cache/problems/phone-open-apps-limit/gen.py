import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 50000
    print(25000, q)
    for i in range(25000):
        print("O", i + 1)
    for i in range(q - 25000):
        print("C", rng.randint(30000, 10**5))
else:
    cap, q, keys = A[2], A[3], A[4]
    print(cap, q)
    for i in range(q):
        r = rng.random()
        if r < 0.55:
            print("O", rng.randint(1, keys))
        elif r < 0.75:
            print("C", rng.randint(1, keys))
        else:
            print("P")
