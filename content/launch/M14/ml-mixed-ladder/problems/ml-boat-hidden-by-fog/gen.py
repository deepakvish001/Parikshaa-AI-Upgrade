import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "calm", "wild") else rng.randint(1, n)
    pick = lambda: round(10 ** rng.uniform(-2, 2), 2)
    x0, v0 = round(rng.uniform(-100, 100), 1), round(rng.uniform(-9, 9), 1)
    px, pv, q, r = pick(), pick(), pick(), pick()
    if kind == "calm":
        q, r = 0.01, 100
    if kind == "wild":
        q, r = 20, 0.05
    if kind == "full":
        q, r = 0.3, 6
    fog = {"foggy": 0.8, "clear": 0.0}.get(kind, 0.35)
    x, v = rng.gauss(x0, px ** 0.5), rng.gauss(v0, pv ** 0.5)
    row, quiet = [], 0
    for i in range(m):
        if rng.random() < fog and quiet < 60 or (kind == "late" and i < m - 1):
            row.append("nan")
            quiet += 1
        else:
            row.append("%.2f" % max(-1e7, min(1e7, rng.gauss(x, r ** 0.5))))
            quiet = 0
        x, v = x + v, v + rng.gauss(0, q ** 0.5)
        if abs(x) > 3e6:
            v = -v
    out += ["%d %s %s %s %s %s %s" % (m, x0, v0, px, pv, q, r), " ".join(row)]
print("\n".join(out))
