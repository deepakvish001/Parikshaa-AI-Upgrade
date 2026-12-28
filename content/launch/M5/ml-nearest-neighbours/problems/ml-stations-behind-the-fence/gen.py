import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, m) if kind.startswith("full") else (rng.randint(1, n), rng.randint(1, m))
    d = int(kind[4:]) if kind.startswith("full") else rng.randint(1, 3)
    k = min(a, 10 if kind.startswith("full") else rng.randint(1, 5))
    top = 10000 if kind.startswith("full") or kind == "real" else (4 if kind == "tie" else 12)
    if kind == "line":
        d, top = 2, 9
    seen, rows = set(), []
    while len(rows) < a:
        x = tuple(rng.randint(0, top) for _ in range(d))
        if kind == "line":
            x = (5, x[1])
        if kind.startswith("full"):
            if x in seen:
                continue
            seen.add(x)
        rows.append(x)
    out.append("%d %d %d %d" % (a, b, d, k))
    for _ in range(b):
        rows.append(rows[rng.randrange(a)] if rng.random() < 0.2 else tuple(rng.randint(0, top) for _ in range(d)))
    out += [" ".join(map(str, x)) for x in rows]
print("\n".join(out))
