import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    if kind in ("big", "square"):
        h = w = size
    else:
        h, w = rng.randint(1, size), rng.randint(1, size)
    p, q = rng.randint(1, h), rng.randint(1, w)
    if kind == "square":
        p = q = rng.randint(min(2, h), h)
    if kind == "big":
        p, q = h * 2 // 3, w * 2 // 3
    if kind == "all":
        p, q = h, w
    if kind == "onerow":
        p = 1
    print(h, w, p, q)
    for _ in range(h):
        print(*[rng.randint(0, 100000) for _ in range(w)])
    print(*rng.sample(range(h), p))
    print(*rng.sample(range(w), q))
