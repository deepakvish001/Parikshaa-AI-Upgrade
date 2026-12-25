import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q, rng.randint(1, 100))
opened = 0
for i in range(q):
    r = rng.randint(1, 100)
    if opened == 0 and r <= 80 or r <= (3 if kind == "one" else 10):
        print("open")
        opened += 1
    elif r <= (45 if kind == "fares" else 18):
        print("fare", rng.randint(1, 100))
    elif r <= (45 if kind == "close" else 24):
        print("close")
    elif opened:
        w = 1 if kind == "one" else rng.randint(1, opened)
        lo = -100 if kind in ("refund", "big") else -3
        hi = 100 if kind == "big" else (1 if kind == "refund" else 3)
        print("sell", w, rng.randint(lo if kind != "refund" else -5, hi if kind != "refund" else 5))
    else:
        print("close")
