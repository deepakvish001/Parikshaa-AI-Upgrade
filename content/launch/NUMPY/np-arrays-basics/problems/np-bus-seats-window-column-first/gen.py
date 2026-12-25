import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    if kind == "full":
        n = hi
        w = rng.choice([2, 3, 4, 5, 6, 8])
    else:
        w = rng.randint(1, 5)
        n = w * rng.randint(1, max(1, hi // w))
        if kind == "onew":
            w = 1
        if kind == "onerow":
            w = n
    print(n, w)
    top = 3 if kind == "same" else 100000
    print(*[rng.randint(0, top) for _ in range(n)])
