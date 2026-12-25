import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, cells, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    if kind == "small":
        r, c = rng.randint(1, 6), rng.randint(3, 6)
        w = rng.randint(0, 4)
    elif kind == "flat":
        r, c = 1, cells
        w = 30
    elif kind == "thin":
        r, c = cells // 3, 3
        w = 30
    else:
        r = rng.randint(20, 100)
        c = cells // r
        w = 30
    p = rng.choice([0.25, 0.45, 0.6])
    print(r, c, w)
    for _ in range(r):
        print("".join("X" if rng.random() < 0.1 else "#" if rng.random() < p else "." for _ in range(c)))
