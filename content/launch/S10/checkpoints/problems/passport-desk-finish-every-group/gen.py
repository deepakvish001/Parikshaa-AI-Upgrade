import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, amax, bmax, kind = A[1], A[2], A[3], A[4]
if kind == "random":
    a = sorted(rng.randint(0, amax) for _ in range(n))
    b = [rng.randint(1, bmax) for _ in range(n)]
elif kind == "together":
    t = rng.randint(0, amax)
    a = [t] * n
    b = [rng.randint(1, bmax) for _ in range(n)]
elif kind == "apart":
    step = max(1, amax // n)
    a = [i * step for i in range(n)]
    b = [rng.randint(1, max(1, min(bmax, step))) for _ in range(n)]
elif kind == "tight":
    a, b, t = [], [], 0
    for i in range(n):
        x = rng.randint(1, bmax)
        a.append(min(amax, t))
        b.append(x)
        t += x + rng.choice([-1, 0, 0, 1])
        t = max(t, a[-1])
elif kind == "falling":
    a = [min(amax, i) for i in range(n)]
    b = [bmax - (i % 2) if bmax > 1 else 1 for i in range(n)]
elif kind == "rising":
    a = [min(amax, i * (amax // n)) for i in range(n)]
    b = [1] * n
elif kind == "bursts":
    a = sorted(rng.choice([0, amax // 3, amax // 2, amax]) for _ in range(n))
    b = [rng.randint(1, bmax) for _ in range(n)]
else:
    a = [amax] * n
    a[:n // 2] = [0] * (n // 2)
    b = [bmax] * n
print(n)
for x, y in zip(a, b):
    print(x, y)
