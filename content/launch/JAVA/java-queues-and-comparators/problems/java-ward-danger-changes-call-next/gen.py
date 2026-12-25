import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind in ("anti", "antiup"):
    n = q // 2
    for i in range(1, n + 1):
        print("arrive", i, i if kind == "antiup" else rng.randint(1, 1000))
    for i in range(n, q):
        if i % 50 == 0:
            print("call")
        else:
            print("change", rng.randint(n // 2, n), rng.randint(1, 1000))
else:
    ids = 4 if kind in ("tiny", "again", "ties") else max(5, q // 4)
    big = kind == "big"
    waiting = set()
    for i in range(q):
        c = rng.choice(["arrive", "arrive", "change", "change", "leave", "call", "call"])
        if kind == "nocall" and c == "call" and i < q - 3:
            c = "change"
        x = rng.randint(1, ids)
        if c == "arrive" and x in waiting:
            c = "change"
        if big:
            v = rng.choice([1000000000, -1000000000, 999999999])
        elif kind == "ties":
            v = rng.randint(0, 1)
        elif kind == "again":
            v = rng.choice([-1, 0, 1])
        else:
            v = rng.randint(-5, 5)
        if c == "arrive":
            waiting.add(x)
            print(c, x, v)
        elif c == "change":
            print(c, x, v)
        elif c == "leave":
            waiting.discard(x)
            print(c, x)
        else:
            print(c)
