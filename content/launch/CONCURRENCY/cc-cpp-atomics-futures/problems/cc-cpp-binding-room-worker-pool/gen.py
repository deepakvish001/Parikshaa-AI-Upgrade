import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
r = A[1]
top = A[2]
print(r)
for t in range(r):
    w = rng.randint(1, 6)
    m = rng.randint(0, top)
    if kind == "single":
        w = 1
    elif kind == "full":
        w, m = 6, top
    elif kind == "few":
        w = 6
        m = rng.randint(0, 5)
    elif kind == "queue":
        w = rng.randint(1, 2)
        m = top
    hi = 1000000 if kind in ("full", "queue", "big") else 20
    v = [hi] * m if kind == "full" else [rng.randint(0, hi) for _ in range(m)]
    print(w, m, *v)
