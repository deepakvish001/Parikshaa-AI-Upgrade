import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
wide = 1000000000
if kind == "anti":
    print(n, wide)
    for i in range(n):
        print(i, rng.randint(0, 9))
else:
    w = {"one": 1, "whole": wide, "jump": 10, "small": rng.randint(1, 4), "same": 1, "up": 50, "down": 50, "big": 7}.get(kind, 1000)
    print(n, w)
    t = 0
    for i in range(n):
        if kind == "jump":
            t += 30 if rng.randint(1, 4) == 1 else 1
        elif kind == "same":
            t += 1 if rng.randint(1, 5) == 1 else 0
        elif kind in ("big", "small", "one", "whole"):
            t += rng.randint(0, 2)
        else:
            t += rng.randint(0, 10)
        t = min(t, 1000000)
        if kind == "big":
            v = rng.choice([-2000000000, 2000000000, 0])
        elif kind == "up":
            v = i
        elif kind == "down":
            v = -i
        else:
            v = rng.randint(-9, 9)
        print(t, v)
