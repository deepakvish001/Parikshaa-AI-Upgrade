import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 40000
    print(q)
    for i in range(q // 2):
        print("S", 1, i + 1, i % 1000 + 1)
    for i in range(q // 2):
        print("Q", 1, rng.randint(1, q))
else:
    q, people, span = A[2], A[3], A[4]
    print(q)
    for i in range(q):
        r = rng.random()
        p, t = rng.randint(1, people), rng.randint(1, span)
        if r < 0.45:
            print("S", p, t, rng.randint(1, 1000))
        elif r < 0.65:
            print("C", p, t)
        else:
            print("Q", p, t)
