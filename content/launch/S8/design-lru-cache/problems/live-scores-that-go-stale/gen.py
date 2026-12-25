import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 40000
    print(20000, 10**6, q)
    for i in range(20000):
        print("S", 1, i + 1, rng.randint(0, 1000))
    for i in range(q - 20001):
        print("R", 2, rng.randint(30000, 10**5))
    print("C", 3)
else:
    cap, life, q, keys, step = A[2], A[3], A[4], A[5], A[6]
    print(cap, life, q)
    t = 0
    for i in range(q):
        t = min(10**6, t + rng.randint(0, step))
        r = rng.random()
        match = rng.randint(1, keys)
        if i == q - 1:
            print("C", t)
        elif r < 0.45:
            print("S", t, match, rng.randint(0, 1000))
        elif r < 0.85:
            print("R", t, match)
        else:
            print("C", t)
