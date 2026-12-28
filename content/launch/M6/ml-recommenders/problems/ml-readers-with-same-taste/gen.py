import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for c in range(t):
    axis = rng.randint(0, 1)
    if kind == "full":
        u, b = n, m
        axis = seed % 2
    else:
        u, b = rng.randint(1, n), rng.randint(1, m)
        if axis == 0:
            u = max(u, 2)
        else:
            b = max(b, 2)
    fill = {"sparse": 0.25, "dense": 0.9, "full": 0.6, "same": 0.7}.get(kind, 0.5)
    out.append("%d %d %d" % (u, b, axis))
    star = rng.randint(1, 5)
    for i in range(u):
        row = [0 if rng.random() > fill else (star if kind == "same" else rng.randint(1, 5)) for _ in range(b)]
        out.append(" ".join(map(str, row)))
print("\n".join(out))
