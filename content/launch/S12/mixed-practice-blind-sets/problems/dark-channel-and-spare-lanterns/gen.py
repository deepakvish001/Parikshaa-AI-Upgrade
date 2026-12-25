import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
size, n = A[2], A[3]
smax = A[4]
if kind == "random":
    k = rng.randint(0, 3)
    xs = [(rng.randint(1, size), rng.randint(0, smax)) for _ in range(n)]
elif kind == "nospare":
    k = 0
    xs = [(rng.randint(1, size), rng.randint(0, smax)) for _ in range(n)]
elif kind == "many":
    k = rng.randint(size // 3, size)
    xs = [(rng.randint(1, size), rng.randint(0, smax)) for _ in range(n)]
elif kind == "left":
    k = rng.randint(0, 2)
    xs = [(1, rng.randint(0, smax)) for _ in range(n)]
elif kind == "late":
    k = rng.randint(1, 3)
    xs = [(rng.randint(1, size), smax) for _ in range(n)]
elif kind == "comb":
    step = max(2, size // n)
    xs = [(min(size, 1 + i * step), 0) for i in range(n)]
    k = max(1, n // 2)
elif kind == "far":
    k = 1
    xs = [(1, smax) for _ in range(n)]
else:
    k = size // 7
    xs = [(rng.randint(1, size), rng.randint(0, smax)) for _ in range(n)]
print(size, len(xs), k)
for x, s in xs:
    print(x, s)
