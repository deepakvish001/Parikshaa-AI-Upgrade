import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 40000
    print(100000, q)
    for i in range(19999):
        print("M", i + 1, 5)
    print("S")
    for i in range(q - 20000):
        print("L", 0, 100000)
else:
    n, q = A[2], A[3]
    print(n, q)
    saved = 0
    for i in range(q):
        r = rng.random()
        if r < 0.45:
            print("M", rng.randint(1, n), rng.randint(0, 99))
        elif r < 0.65 or saved == 0:
            print("S")
            saved += 1
        else:
            print("L", rng.randint(0, saved - 1), rng.randint(1, n))
