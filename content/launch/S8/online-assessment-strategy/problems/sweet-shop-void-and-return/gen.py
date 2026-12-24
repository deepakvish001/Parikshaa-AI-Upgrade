import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, wv, wb = A[1], A[2], A[3]
print(q)
for _ in range(q):
    x = rng.randint(1, 100)
    if x <= wv:
        print("V")
    elif x <= wv + wb:
        print("B")
    else:
        print("S", rng.randint(1, 1000))
