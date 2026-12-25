import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**15
s = rng.randint(1, n)
t = rng.randint(0, 3 * n)
if kind == "rand":
    dirs = "".join(rng.choice("LR") for _ in range(n))
elif kind == "loop":
    cut = rng.randint(1, max(1, n - 1))
    dirs = ("R" * cut + "L" * n)[:n]
    s = rng.choice([1, n, s])
elif kind == "out":
    side = rng.choice("LR")
    dirs = side * n
    edge = n - s + 1 if side == "R" else s
    t = max(0, edge + rng.randint(-1, 1))
elif kind == "zero":
    dirs = "".join(rng.choice("LR") for _ in range(n))
    t = 0
elif kind == "longloop":
    dirs = ("R" * (n - 1) + "L")[:n]
    s = rng.randint(1, max(1, n // 4))
    t = big - rng.randint(0, 3)
elif kind == "longleft":
    dirs = ("R" + "L" * n)[:n]
    s = n - rng.randint(0, n // 4)
    t = big - rng.randint(0, 3)
elif kind == "longout":
    side = rng.choice("LR")
    dirs = side * n
    s = 1 if side == "R" else n
    t = big - rng.randint(0, 3)
elif kind == "exact":
    dirs = "R" * n
    s = 1
    t = n - 1 + rng.randint(0, 1)
else:
    dirs = ("R" * (n - 1) + "L")[:n]
    s = 1
    t = 2**32 * rng.randint(1, 1000) + rng.randint(0, 1)
print(n, s, t)
print(dirs)
