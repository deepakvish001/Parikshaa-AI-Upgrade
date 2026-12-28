import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    d = 5 if kind == "full" else rng.randint(1, 5)
    if kind in ("match", "line"):
        d = rng.randint(1, 2)
    C = rng.randint(1, 8) if kind != "full" else 8
    top = {"full": 10000, "wide": 10000, "match": 2, "line": 8}.get(kind, rng.choice([3, 10, 60]))
    k = rng.randint(1, m)
    if kind == "full":
        k = rng.randint(3, 40)
    if kind == "few":
        k = min(m, rng.randint(2, 5))
    out.append("%d %d %d %d" % (m, d, k, C))
    for _ in range(m):
        out.append(" ".join(str(rng.randint(0, top)) for _ in range(d)) + " %d" % rng.randrange(C))
    out.append(" ".join(str(rng.randint(0, top)) for _ in range(d)))
print("\n".join(out))
