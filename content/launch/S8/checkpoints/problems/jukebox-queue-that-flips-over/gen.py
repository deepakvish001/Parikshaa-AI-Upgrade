import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, mode = A[1], A[2]
print(q)
for i in range(q):
    if mode == "anti":
        if i < q * 2 // 3:
            print("ADD", rng.randint(1, 10**6))
        else:
            print("FLIP")
        continue
    r = rng.randint(1, 100)
    if r <= 30:
        print("ADD", rng.randint(1, 10**6))
    elif r <= 50:
        print("NEXT", rng.randint(1, 10**6))
    elif r <= 70:
        print("FLIP")
    else:
        print("PLAY")
