import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def free(vs):
    done = []
    for v in vs:
        for _ in range(2):
            for q in done:
                s = sum(a * b for a, b in zip(v, q))
                v = [a - s * b for a, b in zip(v, q)]
        size = sum(a * a for a in v) ** 0.5
        if size < 0.02:
            return False
        done.append([a / size for a in v])
    return True


seed, t, top, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    while True:
        m, n = rng.randint(1, top), rng.randint(1, top)
        if kind == "square":
            n = m
        if kind == "tall":
            m, n = max(m, n) + 1, min(m, n)
        if kind == "wide":
            m, n = min(m, n), max(m, n) + 1
        if kind == "bigtall":
            m, n = 200, 150
        if kind == "bigwide":
            m, n = 150, 200
        if kind == "bigsquare":
            m, n = 170, 170
        k, long = min(m, n), max(m, n)
        if kind == "close":
            base = [rng.uniform(-20, 20) for _ in range(long)]
            vs = [[round(b + rng.gauss(0, 0.2), 4) for b in base] for _ in range(k)]
        elif kind in ("whole", "square"):
            vs = [[rng.randint(-3, 3) for _ in range(long)] for _ in range(k)]
        else:
            vs = [[round(rng.gauss(0, 1), 4) for _ in range(long)] for _ in range(k)]
        if free(vs):
            break
    rows = vs if m < n else [list(r) for r in zip(*vs)]
    gain = rng.choice(["1", "1.4142", "0.5", "2.5", "%.3f" % rng.uniform(0.1, 10)])
    out.append("%d %d %s" % (m, n, gain))
    out += [" ".join("%g" % v if isinstance(v, int) else "%.4f" % v for v in r) for r in rows]
    x = [0] * n if rng.random() < 0.1 else [round(rng.uniform(-5, 5), 2) for _ in range(n)]
    out.append(" ".join("%.2f" % v for v in x))
print("\n".join(out))
