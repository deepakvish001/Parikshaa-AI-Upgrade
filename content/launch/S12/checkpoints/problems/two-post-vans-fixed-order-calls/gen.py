import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
hi = A[3]
p, q = rng.randint(1, 100), rng.randint(1, 100)
if kind == "same":
    p = q = rng.randint(1, 100)
if kind == "skew":
    p, q = 1, 100
if kind == "big":
    p = q = 100
s, t = rng.randint(0, hi), rng.randint(0, hi)
if kind == "big":
    x = [(10**9 if i % 3 == 0 else (0 if i % 3 == 1 else 5 * 10**8)) for i in range(n)]
    s, t = 0, 0
elif kind == "zigzag":
    x = [(rng.randint(0, hi // 10) if i % 2 == 0 else hi - rng.randint(0, hi // 10)) for i in range(n)]
elif kind == "three":
    base = [rng.randint(0, hi) for _ in range(3)]
    x = [rng.choice(base) for _ in range(n)]
elif kind == "drift":
    x = [min(hi, i * max(1, hi // n)) for i in range(n)]
else:
    x = [rng.randint(0, hi) for _ in range(n)]
print(n, p, q, s, t)
print(*x)
