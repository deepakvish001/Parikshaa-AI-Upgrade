import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 40000
    print(10**9, q)
    for i in range(20000):
        print("S", i + 1, rng.randint(1, 10**5), 1)
    for i in range(q - 20000):
        print("L", rng.randint(30000, 10**5))
else:
    space, q, keys, big = A[2], A[3], A[4], A[5]
    print(space, q)
    for i in range(q):
        if rng.random() < 0.55:
            print("S", rng.randint(1, keys), rng.randint(1, 10**5), rng.randint(1, min(big, space)))
        else:
            print("L", rng.randint(1, keys))
