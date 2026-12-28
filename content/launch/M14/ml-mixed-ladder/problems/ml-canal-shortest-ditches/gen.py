import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    r = 1000 if kind in ("full", "wide", "beyond") else 5
    d = 2 if r == 1000 else 0

    def spot(s=1.0):
        return [round(rng.uniform(-r * s, r * s), d) for _ in range(2)]

    a, b = spot(0.2 if kind == "beyond" else 1), spot(0.2 if kind == "beyond" else 1)
    if kind == "well" and rng.random() < 0.6:
        b = list(a)
    if kind == "straight":
        i = rng.randrange(2)
        b[i] = a[i]
    if kind == "short":
        b = [round(a[0] + rng.uniform(-0.05, 0.05), 2), round(a[1] + rng.uniform(-0.05, 0.05), 2)]
    out += [str(m), "%.2f %.2f %.2f %.2f" % (a[0], a[1], b[0], b[1])]
    for _ in range(m):
        p = spot()
        if kind == "on":
            p = list(rng.choice([a, b, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]]))
        out.append("%.2f %.2f" % (p[0], p[1]))
print("\n".join(out))
