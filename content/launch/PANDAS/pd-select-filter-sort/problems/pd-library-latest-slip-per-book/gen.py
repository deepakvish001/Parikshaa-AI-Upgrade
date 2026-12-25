import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
per = max(1, min(top, 3000 // t))
print(t)
for _ in range(t):
    n = per if kind in ("big", "same", "distinct") else rng.randint(1, per)
    print(n)
    for i in range(n):
        if kind == "same":
            m, b = "m1", "b1"
        elif kind == "distinct":
            m, b = f"m{i}", "b1"
        else:
            hi = 30 if kind == "big" else 3
            m, b = f"m{rng.randint(1, hi)}", f"b{rng.randint(1, hi)}"
        print(m, b, rng.randint(0, 500 if kind in ("big", "distinct") else 3))
