import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V0, d0, n0, k0, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "huge")
    V = V0 if full else rng.randint(2, V0)
    d = d0 if full else rng.randint(1, d0)
    n = n0 if full else rng.randint(1, n0)
    k = k0 if full else rng.randint(1, k0)
    p = rng.choice([0, 0.5, 0.75, 1]) if kind != "full" else 0.75
    rate = rng.choice([0.1, 0.5, 1, 2.5])
    size = {"big": 20.0, "huge": 5.0}.get(kind, 2.0)
    if size * size * d > 1000:
        size = int((1000 / d) ** 0.5 * 10) / 10
    seen = [rng.randint(1, 1000000) if full else rng.randint(0, 6) for _ in range(V)]
    if kind == "zero":
        seen = [0 if rng.random() < 0.6 else rng.randint(1, 5) for _ in range(V)]
        seen[0] = 0
    if sum(seen) == 0:
        seen[-1] = 3
    w = [x ** p if x else 0.0 for x in seen]
    s = sum(w)
    run, acc = [], 0.0
    for x in w:
        acc += x / s
        run.append(acc)
    import bisect

    def luck():
        if kind == "zero" and rng.random() < 0.3:
            return "0.000000"
        while True:
            u = rng.randint(1, 999999) / 1000000
            at = bisect.bisect(run, u)
            if all(abs(run[q] - u) > 1e-8 for q in range(max(0, at - 1), min(V, at + 1))):
                return "%.6f" % u

    out.append("%d %d %d %d %s %s" % (V, d, n, k, p, rate))
    out.append(" ".join(map(str, seen)))
    for _ in range(2 * V):
        out.append(" ".join("%.2f" % rng.uniform(-size, size) for _ in range(d)))
    few = max(1, V // 10) if kind == "huge" else V
    for _ in range(n):
        out.append(" ".join([str(rng.randrange(few)), str(rng.randrange(V))] + [luck() for _ in range(k)]))
print("\n".join(out))
