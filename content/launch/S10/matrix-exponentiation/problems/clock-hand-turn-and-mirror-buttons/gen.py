import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mt, bt, top, kind = A[1], A[2], A[3], A[4]
m, b = rng.randint(1, mt), rng.randint(1, bt)
n = rng.randint(0, top)
s = rng.randrange(m)
buttons = [(rng.randint(0, 1), rng.randrange(m)) for _ in range(b)]
if kind == "turns":
    buttons = [(0, d) for _, d in buttons]
elif kind == "mirrors":
    buttons = [(1, d) for _, d in buttons]
elif kind == "twins":
    d = rng.randrange(m)
    buttons = [(1, d), (1, d), (0, 1 % m), (0, 1 % m)]
elif kind == "onemirror":
    buttons = [(1, rng.randrange(m))]
elif kind == "even":
    m = max(2, m - m % 2)
    s = rng.randrange(m)
    buttons = [(rng.randint(0, 1), 2 * rng.randrange(m // 2)) for _ in range(b)]
elif kind in ("max", "full"):
    m, b = mt, bt
    s = m - 1
    n = top - rng.randint(0, 5) if kind == "max" else 2**59 - 1 - rng.randint(0, 3)
    buttons = [(rng.randint(0, 1), rng.randrange(m)) for _ in range(b)]
print(m, s, n, len(buttons))
for button in buttons:
    print(*button)
