import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
rush = 0
up = 1
for i in range(q):
    r = rng.random()
    top = 9 if kind == "small" else 1000000
    if kind != "calm" and rush < 100 and (kind == "rush" or r < 0.4):
        rush += 1
        m = rng.randint(2, 4)
        if kind == "rush":
            print(2, m, *[min(1000000, up + rng.randint(1, 50) * j) for j in range(1, m + 1)])
            up = min(999000, up + 250)
        else:
            print(2, m, *[rng.randint(1, top) for _ in range(m)])
    elif kind not in ("calm", "rush") and r > 0.85:
        print(3)
    elif kind == "calm":
        print(1, i + 1)
    else:
        print(1, rng.randint(1, top))
