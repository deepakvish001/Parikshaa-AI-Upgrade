import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, fans, mode = A[1], A[2], A[3]
print(q)
for i in range(q):
    if mode == "fill":
        if i < q // 2:
            print("B", rng.randint(1, fans))
        elif i % 8 == 0:
            print("D", rng.randint(0, 10**9))
        else:
            print("F", rng.randint(1, fans))
    else:
        c = rng.random()
        if c < 0.45:
            print("B", rng.randint(1, fans))
        elif c < 0.7:
            print("F", rng.randint(1, fans))
        else:
            print("D", rng.randint(0, 10**9))
