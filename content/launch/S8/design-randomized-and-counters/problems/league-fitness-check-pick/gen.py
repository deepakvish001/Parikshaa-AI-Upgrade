import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, ids, mode = A[1], A[2], A[3]
print(q)
for i in range(q):
    if mode == "grow":
        if i < q // 2:
            print("J", i + 1)
        elif i % 10 == 0:
            print("P", rng.randint(0, 10**9))
        else:
            print("L", rng.randint(500000, 10**6))
    else:
        c = rng.random()
        if c < 0.45:
            print("J", rng.randint(1, ids))
        elif c < 0.7:
            print("L", rng.randint(1, ids))
        else:
            print("P", rng.randint(0, 10**9))
