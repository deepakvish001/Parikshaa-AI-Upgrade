import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
if kind == "equal":
    v = [top] * n
elif kind == "big":
    v = [rng.randint(max(1, top - 20), top) for _ in range(n)]
elif kind == "doubling":
    v = [2 ** (i % 10) for i in range(n)]
elif kind == "twins":
    v = []
    while len(v) < n:
        x = rng.randint(1, top)
        v += [x, x]
    v = v[:n]
elif kind == "onebig":
    v = [rng.randint(1, 3) for _ in range(n - 1)] + [top]
    rng.shuffle(v)
elif kind == "steps":
    v = [1 + (i * top) // n for i in range(n)]
    rng.shuffle(v)
else:
    v = [rng.randint(1, top) for _ in range(n)]
print(n)
print(*v)
