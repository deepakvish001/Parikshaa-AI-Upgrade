import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 60000
    print(q)
    for i in range(30000):
        print("O", i + 1)
    for i in range(30000):
        print(rng.choice("HL"))
else:
    q, dishes, up = A[2], A[3], A[4]
    print(q)
    for i in range(q):
        r = rng.randrange(100)
        d = rng.randint(1, dishes)
        if r < up:
            print("O", d)
        elif r < up + 20:
            print("C", d)
        elif r < up + 26:
            print("D", d)
        else:
            print(rng.choice("HL"))
