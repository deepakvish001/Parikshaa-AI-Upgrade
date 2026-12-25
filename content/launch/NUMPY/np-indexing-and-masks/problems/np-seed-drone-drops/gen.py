import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    if kind == "big":
        h = w = size
    else:
        h, w = rng.randint(1, size), rng.randint(1, size)
    k = 5000 if kind == "big" else rng.randint(1, 10)
    top = 1000 if kind == "big" else 9
    need = rng.randint(1, 1000) if kind == "big" else rng.randint(1, 12)
    if kind == "inside":
        rows = [rng.randrange(h) for _ in range(k)]
        cols = [rng.randrange(w) for _ in range(k)]
    elif kind == "low":
        rows = [rng.randint(-h, h - 1) for _ in range(k)]
        cols = [rng.randint(-w, w - 1) for _ in range(k)]
    elif kind == "pile":
        a, b = rng.randrange(h), rng.randrange(w)
        rows = [a] * k
        cols = [b] * k
    else:
        rows = [rng.randint(-3, h + 2) for _ in range(k)]
        cols = [rng.randint(-3, w + 2) for _ in range(k)]
    print(h, w, k, need)
    print(*rows)
    print(*cols)
    print(*[rng.randint(1, top) for _ in range(k)])
