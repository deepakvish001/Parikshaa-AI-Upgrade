import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, d, rounds, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    c = k if full else rng.randint(1, k)
    w = d if full else rng.randint(1, d)
    r = rounds if full else rng.randint(1, rounds)
    span = {"tiny": 3, "same": 50}.get(kind, 100)
    mids = [[rng.randint(-span, span) for _ in range(w)] for _ in range(c)]
    pts = []
    for _ in range(m):
        if kind in ("full", "blobs"):
            mid = rng.choice(mids)
            pts.append([max(-100, min(100, v + round(rng.gauss(0, 18)))) for v in mid])
        elif kind == "same":
            pts.append(mids[0])
        else:
            pts.append([rng.randint(-span, span) for _ in range(w)])
    if kind == "lonely":
        pts = [[abs(v) // 2 + 1 for v in p] for p in pts]
        start = [[rng.randint(-100, 60) for _ in range(w)] for _ in range(c)]
    elif kind == "close":
        a = pts[0]
        start = [[max(-100, min(100, v + rng.randint(-2, 2))) for v in a] for _ in range(c)]
    else:
        start = [list(rng.choice(pts)) if rng.random() < 0.7 else [rng.randint(-span, span) for _ in range(w)] for _ in range(c)]
    out.append("%d %d %d %d" % (m, c, w, r))
    out += [" ".join(map(str, p)) for p in pts + start]
print("\n".join(out))
