import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, w, mode, top = A[1], A[2], A[3], A[4], A[5]
print(r, c, w)
for i in range(r):
    if mode == "wide":
        print(*[rng.randint(1, top) for _ in range(c)])
    elif mode == "late":
        print(*[top - rng.randint(0, 100000) for _ in range(c)])
    else:
        print(*[(j + 1) * 100 + rng.randint(1, 99) for j in range(c)])
