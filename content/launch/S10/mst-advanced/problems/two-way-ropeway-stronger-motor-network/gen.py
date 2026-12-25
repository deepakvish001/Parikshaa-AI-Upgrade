import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode, top = A[1], A[2], A[3]
a = [rng.randint(0, top) for _ in range(n)]
b = [rng.randint(0, top) for _ in range(n)]
if mode == "same":
    a = [top] * n
    b = [top] * n
elif mode == "flatdiff":
    b = [rng.randint(0, top // 2) for _ in range(n)]
    a = [x + top // 2 for x in b]
elif mode == "mirror":
    b = [top - x for x in a]
elif mode == "equalab":
    b = a[:]
elif mode == "twosides":
    for i in range(n):
        if i % 2:
            a[i], b[i] = rng.randint(0, top // 10), rng.randint(top - top // 10, top)
        else:
            a[i], b[i] = rng.randint(top - top // 10, top), rng.randint(0, top // 10)
elif mode == "high":
    a = [rng.randint(top - top // 100, top) for _ in range(n)]
    b = [rng.randint(top - top // 100, top) for _ in range(n)]
elif mode == "chain":
    a = sorted(a)
    b = [x // 2 for x in a]
    p = list(range(n))
    rng.shuffle(p)
    a, b = [a[i] for i in p], [b[i] for i in p]
elif mode == "hubs":
    for i in range(n):
        if rng.random() < 0.01:
            a[i], b[i] = rng.randint(0, 3), rng.randint(0, top)
print(n)
print(*a)
print(*b)
