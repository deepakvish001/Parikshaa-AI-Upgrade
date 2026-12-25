# Args: seed, largest n, largest level, optional mode (zero, middle, exact, zigzag, huge)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

most, top = A[1], A[2]
n = rng.randint(1, most)
if A[0] >= 40:
    n = most
d = rng.randint(0, max(0, top // 2))
if A[0] >= 40:
    d = rng.randint(1, 50)
if A[0] >= 50:
    d = 1
mode = A[3] if len(A) > 3 else "any"
if mode != "any":
    n = most
    if mode == "zero":
        d, rows = 0, [(1, top)] * n
    elif mode == "middle":
        d, rows = top // 2, [(1, top)] * n
    elif mode == "exact":
        # each lamp has two levels next to one end, the gap is exactly d
        d = 1000
        rows = [(1, 2) if i % 2 == 0 else (1001, 1002) for i in range(n)]
    elif mode == "zigzag":
        d = rng.randint(300, 700)
        rows = [(rng.randint(1, 200), rng.randint(1200, top)) for _ in range(n)]
    else:
        d, rows = top, [(1, top)] * n
    print(n, d)
    for a, b in rows:
        print(a, b)
    sys.exit(0)
print(n, d)
for _ in range(n):
    a = rng.randint(1, top)
    b = rng.randint(a, top)
    if A[0] >= 50:
        a, b = 1, top
    print(a, b)
