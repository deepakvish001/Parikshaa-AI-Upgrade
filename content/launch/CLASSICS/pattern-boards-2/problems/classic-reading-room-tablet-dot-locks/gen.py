import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for i in range(t):
    if kind == "full":
        m, n = 1, 9
    elif kind == "same":
        m = n = rng.randint(1, 9)
    elif kind == "wide":
        m, n = rng.randint(1, 2), rng.randint(8, 9)
    elif kind == "short":
        m = rng.randint(1, 3)
        n = rng.randint(m, 3)
    elif kind == "long":
        m = rng.randint(6, 9)
        n = rng.randint(m, 9)
    else:
        m = rng.randint(1, 9)
        n = rng.randint(m, 9)
    print(m, n)
