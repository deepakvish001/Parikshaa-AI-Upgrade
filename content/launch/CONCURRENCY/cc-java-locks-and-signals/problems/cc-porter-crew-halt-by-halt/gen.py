import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

p, h, kind = A[1], A[2], A[3]
print(p, h)
for r in range(h):
    if kind == "tie":
        row = [rng.randint(0, 2) for _ in range(p)]
    elif kind == "zero":
        row = [0] * p
    elif kind == "big":
        row = [rng.randint(10**9 - 5, 10**9) for _ in range(p)]
    elif kind == "same":
        v = rng.randint(0, 1000)
        row = [v] * p
    elif kind == "falling":
        row = [rng.randint(0, 9) + 100 * (h - r) for _ in range(p)]
    elif kind == "lastwins":
        row = [rng.randint(0, 50) for _ in range(p - 1)] + [rng.randint(60, 99)]
    else:
        row = [rng.randint(0, 100) for _ in range(p)]
    print(*row)
