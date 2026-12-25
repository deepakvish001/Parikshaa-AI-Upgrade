import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = 10 ** 9
print(q)
for i in range(q):
    a = 1 if kind in ("one", "up", "down", "maxv") else rng.randint(1, 2)
    if kind == "up":
        x = i * 1000 - 100
    elif kind == "down":
        x = 100 - i * 1000
    elif kind == "maxv":
        x = big - rng.randint(0, 2)
    elif kind == "minv":
        x = -big + rng.randint(0, 2)
    elif kind == "same":
        x = 7
    elif kind == "wide":
        x = rng.randint(-big, big)
    else:
        x = rng.randint(-4, 4)
    print(a, x)
