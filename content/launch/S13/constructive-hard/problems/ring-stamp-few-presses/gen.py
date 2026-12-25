import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
m, n, kind, slack = A[1], A[2], A[3], A[4]
if kind == "random":
    p = rng.sample(range(m), n)
elif kind == "line":
    s = rng.randint(0, m - n)
    p = range(s, s + n)
elif kind == "behind":
    p = [0] + [m - 1 - i for i in range(n - 1)]
elif kind == "ahead":
    p = [m - 1] + list(range(n - 1))
elif kind == "comb":
    p = [i * (m // n) for i in range(n)]
elif kind == "lumps":
    p = set()
    while len(p) < n:
        s = rng.randrange(m)
        p.update((s + i) % m for i in range(min(n - len(p), max(1, n // 7))))
elif kind == "teeth":
    q = max(1, m // n)
    p = [(i * 3 * q + j) for i in range(m // (3 * q)) for j in range(3)][:n]
    n = len(p)
elif kind == "squares":
    p = sorted({i * i % m for i in range(m)})[:n]
    n = len(p)
p = sorted(p)
need = m / n * (1 + math.log(n)) + 1
print(m, n, math.ceil(need - 1e-9) + slack)
print(*p)
