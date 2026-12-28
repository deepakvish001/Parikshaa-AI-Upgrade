import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, copies, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m, w, k = (n, d, copies) if full else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, copies))
    span = 900 if full else 6
    c = [rng.randint(-span, span) / 2 for _ in range(w)]
    lo, hi = [], []
    for _ in range(w):
        a, b = rng.randint(-span, span) / 2, rng.randint(-span, span) / 2
        if kind == "thin" and rng.random() < 0.5:
            b = a
        lo.append(min(a, b))
        hi.append(max(a, b))
    r = 0 if kind == "zero" else rng.choice([0.5, 2, 3.25, 5]) if not full else 400
    step = [rng.choice([-1, -0.5, 0.25, 1]) if not full else rng.choice([-1, 1]) / 2000 for _ in range(w)]
    out.append("%d %d %d %.2f" % (m, w, k, r))
    out += [" ".join("%.4f" % v for v in row) for row in (lo, hi, c, step)]
    for _ in range(m):
        row = [rng.randint(-2 * span, 2 * span) / 2 for _ in range(w)]
        kick = rng.random()
        if kick < 0.2:
            row = c[:]
        elif kick < 0.4:
            row = c[:]
            row[rng.randrange(w)] += r if rng.random() < 0.5 else -r
        elif kick < 0.5:
            row = [rng.choice(p) for p in zip(lo, hi)]
        out.append(" ".join("%.4f" % max(-1000, min(1000, v)) for v in row))
print("\n".join(out))
