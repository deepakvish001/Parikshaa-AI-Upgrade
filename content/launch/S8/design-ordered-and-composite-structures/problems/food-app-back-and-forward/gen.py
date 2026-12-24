import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = A[2]
    print(q, 1)
    for i in range(q):
        if i < 5:
            print("V", i + 2)
        else:
            print(rng.choice("BF"), 10**9)
else:
    q, pages, steps = A[2], A[3], A[4]
    print(q, rng.randint(1, pages))
    for i in range(q):
        r = rng.random()
        if r < 0.45:
            print("V", rng.randint(1, pages))
        else:
            print("B" if r < 0.75 else "F", rng.randint(1, steps))
