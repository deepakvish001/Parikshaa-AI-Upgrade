import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, k, mode = A[1], A[2], A[3]
print(q, k)
top = 9 if mode in ("small", "fill") else 10**9
for i in range(q):
    r = rng.random()
    if i == q - 1:
        print("at", 1)
    elif mode == "fill":
        print("add", rng.randint(1, top))
    elif r < 0.55:
        print("add", rng.randint(1, top))
    elif r < 0.85:
        print("at", rng.randint(1, min(10**5, k + 1)))
    else:
        print("drop")
