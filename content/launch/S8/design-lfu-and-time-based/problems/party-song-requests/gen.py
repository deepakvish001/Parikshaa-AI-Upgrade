import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 40000
    print(q)
    for i in range(q // 2):
        print("R", i + 1)
    for i in range(q // 2):
        print("P")
else:
    q, keys, share = A[2], A[3], A[4]
    print(q)
    for i in range(q):
        if rng.randint(1, 100) <= share:
            print("R", rng.randint(1, keys))
        else:
            print("P")
