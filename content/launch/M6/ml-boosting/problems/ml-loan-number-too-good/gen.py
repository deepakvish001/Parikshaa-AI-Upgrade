import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "rare")
    m = n if full else rng.randint(1, n)
    q = n if full else rng.randint(1, 6)
    kinds = {"full": 300, "rare": 90000, "one": 1}.get(kind) or rng.randint(1, 5)
    days = {"full": 400, "rare": 1000000, "same": 1}.get(kind) or rng.choice([2, 4, 9, 1000000])
    risk = {}
    tr, dy, ys = [], [], []
    for _ in range(m):
        k = rng.randrange(kinds) * (7 if kind == "gaps" else 1)
        risk.setdefault(k, rng.random())
        tr.append(k)
        dy.append(rng.randint(1, days))
        ys.append(int(rng.random() < risk[k]))
    if kind == "sorted":
        dy.sort()
    new = [rng.randrange(kinds + (0 if full or rng.random() < 0.5 else 3)) * (7 if kind == "gaps" else 1) for _ in range(q)]
    out.append("%d %d %.4f %.2f" % (m, q, rng.randint(0, 10000) / 10000, rng.choice([1, 1.5, 2, 7.25, 100]) if not full else 1.5))
    for row in (tr, dy, ys, new):
        out.append(" ".join(map(str, row)))
print("\n".join(out))
