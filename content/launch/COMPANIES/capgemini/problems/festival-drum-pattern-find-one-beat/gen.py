import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t = A[2]
top = A[3]
print(t)
for i in range(t):
    k = rng.randint(1, top) if kind != "top" else top
    length = 2 ** (k - 1)
    if kind == "first":
        m = 1
    elif kind == "last":
        m = length
    elif kind == "middle":
        m = min(length, max(1, length // 2 + rng.randint(-1, 2)))
    elif kind == "upper":
        m = rng.randint(length // 2 + 1, length)
    else:
        m = rng.randint(1, length)
    print(k, m)
