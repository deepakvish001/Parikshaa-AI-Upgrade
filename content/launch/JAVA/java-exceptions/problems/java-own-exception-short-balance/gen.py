import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
top = 10 ** 9 if kind == "big" else 20
left = 5000
print(q)
for i in range(q):
    add = rng.randint(1, 100) <= (30 if kind == "pay" else 50)
    if add or (i == 0 and kind != "poor"):
        x = rng.randint(1, top) if kind != "bad" else rng.randint(-top, top // 2)
        if kind == "big":
            x = rng.choice([10 ** 9, rng.randint(1, 10 ** 9), -5])
        print(1, x)
    else:
        if kind == "big":
            k = min(left, rng.randint(0, 8))
        elif kind == "long":
            k = min(left, rng.randint(50, 200))
        else:
            k = min(left, rng.randint(0, 4))
        left -= k
        print(2, k, *[rng.randint(max(1, top // 2) if kind == "big" else 1, top) for _ in range(k)])
