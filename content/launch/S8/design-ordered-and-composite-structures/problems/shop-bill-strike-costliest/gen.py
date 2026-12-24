import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 60000
    print(q)
    for i in range(40000):
        print("A", rng.randint(1, 1000000))
    for i in range(q - 40000):
        print("S")
else:
    q, top, u, s = A[2], A[3], A[4], A[5]
    print(q)
    for i in range(q):
        r = rng.randrange(100)
        if r < u:
            print("U")
        elif r < u + s:
            print("S")
        else:
            print("A", rng.randint(1, top))
