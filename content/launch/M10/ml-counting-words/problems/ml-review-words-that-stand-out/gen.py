import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, v, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "even")
    m = n if big else rng.randint(1, n)
    size = v if big else rng.randint(1, v)
    top = {"full": 300, "tie": 2, "even": 3}.get(kind, 9)
    s = rng.choice(["0.25", "0.5", "1", "1.5", "2", "0.37", "10"])
    least = rng.randint(0, 2) if kind != "full" else rng.randint(0, 150)
    k = rng.randint(1, size + 2) if not big else rng.randint(max(1, size // 2), size)
    out.append("%d %d %d %d %d %s" % (m, size, rng.randrange(m), least, k, s))
    for i in range(m):
        lift = rng.random()
        out.append(" ".join(str(0 if rng.random() < 0.3 else int(top * rng.random() ** (0.5 + lift) + 0.5)) for _ in range(size)))
print("\n".join(out))
