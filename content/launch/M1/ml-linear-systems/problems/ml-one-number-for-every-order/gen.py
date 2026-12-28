import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    s = n if kind in ("full", "wide") else rng.randint(1, n)
    q = k if kind in ("full", "wide") else rng.randint(1, k)
    w = m if kind in ("full", "wide", "twice") else rng.randint(1, m)
    rows = []
    for i in range(s):
        row = [0] * s
        for j in rng.sample(range(s), min(s, 8)):
            row[j] = rng.randint(-9, 15) if kind != "plus" else rng.randint(0, 9)
        row[i] = 0
        row[i] = (sum(abs(v) for v in row) + rng.randint(1, 9)) * (1 if kind in ("plus", "full") else rng.choice([1, 1, -1]))
        rows.append(row)
    if kind in ("swap", "wide"):
        rng.shuffle(rows)
    out.append("%d %d %d" % (s, q, w))
    out += [" ".join(map(str, r)) for r in rows]
    out.append(" ".join(str(rng.randint(1, 5000)) for _ in range(s)))
    for _ in range(q):
        few = [rng.randrange(s) for _ in range(w)]
        if kind == "twice":
            few = [rng.choice(few[:2]) for _ in range(w)]
        out.append(" ".join("%d %d" % (i, rng.randint(1, 50)) for i in few))
print("\n".join(out))
