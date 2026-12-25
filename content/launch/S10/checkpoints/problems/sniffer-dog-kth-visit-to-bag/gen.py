import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, q = A[1], A[2]
if q > 100:
    q = 20000
print(q)
for _ in range(q):
    if kind == "tiny":
        n = rng.randint(1, 3)
    elif kind in ("huge", "far") or (kind == "ends" and q > 100):
        n = rng.randint(10**9 - 5, 10**9)
    elif kind == "mid":
        n = rng.randint(2, 10**5)
    else:
        n = rng.randint(1, 9)
    s = rng.randint(1, n)
    p = rng.randint(1, n)
    k = rng.randint(1, 12) if n < 100 else rng.randint(1, 10**9)
    if kind == "ends":
        s = rng.choice([1, n, s])
        p = rng.choice([1, n])
    elif kind == "same":
        p = s
    elif kind == "far":
        k = 10**9 - rng.randint(0, 3)
    elif kind == "behind":
        p = rng.randint(1, s)
    if kind == "huge" and rng.random() < 0.5:
        p = rng.choice([1, n])
        k = 10**9
    print(n, s, p, k)
