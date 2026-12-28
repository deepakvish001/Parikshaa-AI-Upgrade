import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V0, n0, longest, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    V = V0 if full else rng.randint(1, V0)
    n = n0 if full else rng.randint(1, n0)
    P = []
    for _ in range(V + 1):
        w = [rng.randint(1, 60) ** 2 for _ in range(V + 1)]
        if kind == "holes":
            w = [x if rng.random() < 0.85 else 0 for x in w]
            if sum(w) == 0:
                w[0] = 1
        if kind == "badend":
            w[V] = 1
            w[0] += 500
        s = sum(w)
        P.append([x / s for x in w])
    out.append("%d %d" % (V, n))
    for r in P:
        out.append(" ".join("%.6f" % x for x in r))
    for _ in range(n):
        m = longest if kind == "long" else rng.randint(0, longest)
        if kind == "empty" and rng.random() < 0.5:
            m = 0
        out.append(" ".join(map(str, [m] + [rng.randint(0, V - 1) for _ in range(m)])))
print("\n".join(out))
