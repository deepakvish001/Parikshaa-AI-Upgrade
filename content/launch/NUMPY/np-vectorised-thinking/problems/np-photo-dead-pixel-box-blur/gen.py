import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, cells, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    if kind == "small":
        r, c = rng.randint(1, 6), rng.randint(1, 6)
        k = rng.randint(0, 3)
        p = rng.choice([0.0, 0.3, 0.8, 1.0])
    elif kind == "huge":
        r, c, k, p = 100, cells // 100, 20000, 0.2
    elif kind == "line":
        r, c, k, p = 1, cells, cells // 2, 0.2
    else:
        r = rng.randint(20, 100)
        c = cells // r
        k = rng.randint(1, 15)
        p = 0.3
    print(r, c, k)
    for _ in range(r):
        print(*[-1 if rng.random() < p else rng.randint(0, 255) for _ in range(c)])
