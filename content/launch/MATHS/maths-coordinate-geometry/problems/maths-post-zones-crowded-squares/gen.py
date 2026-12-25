import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
C = A[3]
zs = []
for i in range(n):
    if kind == "same":
        z = (0, 0, C, C)
    elif kind == "big":
        z = (rng.randint(0, C // 10), rng.randint(0, C // 10), rng.randint(C - C // 10, C), rng.randint(C - C // 10, C))
    elif kind == "unit":
        a, b = rng.randint(0, C - 1), rng.randint(0, C - 1)
        z = (a, b, a + 1, b + 1)
    elif kind == "strip":
        a = rng.randint(0, C - 1)
        z = (a, 0, a + 1, C) if i % 2 else (0, a, C, a + 1)
    elif kind == "edge":
        a, b = rng.randint(0, C - 1), rng.randint(0, C - 1)
        z = (a, b, C, C)
    else:
        a, c = sorted(rng.sample(range(C + 1), 2))
        b, d = sorted(rng.sample(range(C + 1), 2))
        z = (a, b, c, d)
    zs.append(z)
if kind == "same":
    k = n
elif kind == "big":
    k = max(1, n // 2)
else:
    k = rng.randint(1, min(n, 3 if n < 100 else n // 5))
print(n, k)
for z in zs:
    print(*z)
