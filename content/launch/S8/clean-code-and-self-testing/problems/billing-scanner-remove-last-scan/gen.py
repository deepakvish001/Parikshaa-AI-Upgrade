import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
print(n)
if mode == "rich":
    for _ in range(n):
        print("+", rng.randint(1, 50), 1000000)
elif mode == "far":
    h = n // 2
    for i in range(h):
        print("+", i + 1, rng.randint(1, 100))
    for i in range(n - h):
        print("-", 10**9)
else:
    top = A[3]
    for _ in range(n):
        if rng.random() < 0.6:
            print("+", rng.randint(1, top), rng.randint(1, 100))
        else:
            print("-", rng.randint(1, top))
