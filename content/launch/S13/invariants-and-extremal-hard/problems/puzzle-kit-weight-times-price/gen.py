import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

n, k, box, top, kind = A[1:6]
a = [rng.randint(1, top) for _ in range(n)]
b = [rng.randint(1, top) for _ in range(n)]
if kind == "curve":
    a = [max(1, int(top ** rng.random())) for _ in range(n)]
    b = [min(top, top // x + rng.randint(0, 2)) or 1 for x in a]
elif kind == "arc":
    a = [max(1, int(top - (top - 1) * math.sin(math.pi / 2 * rng.random()))) for _ in range(n)]
    b = [max(1, int(top - math.sqrt(max(0, (top - 1) ** 2 - (top - x) ** 2)))) for x in a]
elif kind == "line":
    b = [top + 1 - x for x in a]
elif kind == "same":
    a = [a[0]] * n
elif kind == "ends":
    for i in range(n):
        if rng.randint(0, 1):
            a[i] = rng.randint(1, max(1, top // 20))
        else:
            b[i] = rng.randint(1, max(1, top // 20))
elif kind == "big":
    a = [top - rng.randint(0, 9) for _ in range(n)]
    b = [top - rng.randint(0, 9) for _ in range(n)]
P, Q = rng.randint(0, box), rng.randint(0, box)
if kind == "ends" and box:
    P, Q = (box, 0) if rng.randint(0, 1) else (0, box)
print(n, k, P, Q)
print(*a)
print(*b)
