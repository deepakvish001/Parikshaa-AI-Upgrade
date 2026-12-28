import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, m, n, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    a, b, c = (k, m, n) if kind == "full" else (rng.randint(1, k), rng.randint(1, m), rng.randint(1, n))
    out.append("%d %d %d" % (a, b, c))
    for _ in range(b):
        p, q = rng.randrange(a), rng.randrange(a)
        if kind == "same" and rng.random() < 0.5:
            q = p
        out.append("%d %d" % (p, q))
    share = {"open": 0.9, "shut": 0.1}.get(kind, 0.5)
    for _ in range(c):
        out.append(" ".join("1" if rng.random() < share else "0" for _ in range(a)))
print("\n".join(out))
