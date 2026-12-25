import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
size = 2**n
print(n, q)
for i in range(q):
    if kind == "random":
        l, r = rng.randint(1, size), rng.randint(1, size)
        l, r = min(l, r), max(l, r)
    elif kind == "single":
        l = r = rng.randint(1, size)
    elif kind == "full":
        l, r = 1, size
    elif kind == "wide":
        l, r = rng.randint(1, max(1, size // 100)), size - rng.randint(0, size // 100)
    elif kind == "top":
        l = 1
        r = rng.randint(1, min(size, 3))
    elif kind == "bottom":
        l = rng.randint(max(1, size - 3), size)
        r = size
    else:
        l = rng.randint(max(1, size // 2 - 2), size // 2 + 1)
        r = min(size, l + rng.randint(0, 2))
    print(l, r)
