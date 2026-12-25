import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 7)
    s = rng.randint(0, n * n // 2 + 2)
else:
    n = A[2] if len(A) > 2 else rng.randint(1, 8)
    top = n * n // 2
    if kind == "huge":
        s = 10**10
    elif kind == "two":
        s = 2
    elif kind == "max":
        s = top
    elif kind == "over":
        s = top + 2 - top % 2
    elif kind == "odd":
        s = top // 2 * 2 - 1 if top > 1 else 1
    elif kind == "near":
        s = max(0, top // 2 * 2 - 2 * rng.randint(1, 3))
    elif kind == "tiny":
        s = 2 * rng.randint(0, 3)
    else:
        s = 2 * rng.randint(0, top // 2)
print(n, s)
