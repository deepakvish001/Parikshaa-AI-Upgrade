import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, top, kind = A[1], A[2], A[3]
print(q)
for t in range(q):
    low = rng.randint(1, top)
    high = rng.randint(low, top)
    k = rng.randint(0, min(top, 6))
    if kind == "single":
        high = low
    elif kind == "zero":
        k = 0
    elif kind == "none":
        k = high + rng.randint(1, 3)
    elif kind == "edge":
        k = rng.choice([high, max(0, high - 1), low])
    elif kind == "wide":
        low, high = rng.randint(1, 3), top
        k = rng.randint(0, 4)
    elif kind == "anyk":
        k = rng.randint(0, top)
    k = min(k, 200000)
    print(low, high, k)
