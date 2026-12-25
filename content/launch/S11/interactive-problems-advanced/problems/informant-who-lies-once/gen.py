import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
print(t)
for i in range(t):
    n = top if kind not in ("mixed", "adaptivemixed") else rng.randint(1, top)
    if kind in ("adaptive", "adaptivemixed") or (kind in ("mixed", "half") and i % 2 == 0):
        print(n, 0, rng.randint(0, 1))
        continue
    x = rng.randint(1, n)
    lie = rng.randint(0, 26)
    if kind == "early":
        lie = rng.randint(1, 3)
    elif kind == "late":
        lie = rng.randint(18, 26)
    elif kind == "ends":
        x = rng.choice([1, n])
    elif kind == "truth":
        lie = 0
    elif kind == "powers":
        x = min(n, max(1, (1 << rng.randrange(20)) + rng.randint(-1, 1)))
    print(n, x, lie)
