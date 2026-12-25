import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = rng.randint(1, hi) if kind != "full" else hi
    a, b = [], []
    for _ in range(n):
        if kind == "small":
            x, y = rng.randint(0, 20), rng.randint(0, 20)
        elif kind == "edge":
            x = rng.randint(0, 32767)
            y = min(32767, max(0, 32767 - x + rng.randint(0, 2)))
        elif kind in ("big", "full"):
            x, y = rng.randint(16000, 32767), rng.randint(16000, 32767)
        else:
            x, y = rng.randint(0, 32767), rng.randint(0, 32767)
        a.append(x)
        b.append(y)
    print(n)
    print(*a)
    print(*b)
