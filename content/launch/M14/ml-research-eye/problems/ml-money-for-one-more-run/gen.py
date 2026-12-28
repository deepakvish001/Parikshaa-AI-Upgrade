import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]


def gains(m, L, u, e):
    N, out = len(m), []
    for i in range(N):
        s = [sum(x * y for x, y in zip(L[i], L[j])) for j in range(N)]
        s[i] += u[i] ** 2
        r = math.sqrt(s[i] + e[i] ** 2)
        top = []
        for b, a in sorted((s[j] / r, m[j]) for j in range(N)):
            z = -1e18
            while top:
                a0, b0, z0 = top[-1]
                if b - b0 > 0:
                    z = (a0 - a) / (b - b0)
                    if z > z0:
                        break
                top.pop()
            if not top:
                z = -1e18
            top.append((a, b, z))
        g = 0.0
        for p, q in zip(top, top[1:]):
            z = abs(q[2])
            g += (q[1] - p[1]) * (math.exp(-z * z / 2) / math.sqrt(2 * math.pi) - z * math.erfc(z / math.sqrt(2)) / 2)
        out.append(g)
    return out


out = [str(t)]
for _ in range(t):
    while True:
        k = n if kind == "full" else rng.randint(2, n)
        d = 8 if kind == "full" else rng.randint(1, 4)
        spread = {"near": 0.5, "far": 12, "equal": 0}.get(kind, 4)
        m = [round(min(100, max(0, 70 + rng.gauss(0, 1) * spread)), 2) for _ in range(k)]
        L = [[round(rng.uniform(-3, 3), 2) if rng.random() < (0.3 if kind == "sparse" else 0.8) else 0.0 for _ in range(d)] for _ in range(k)]
        if kind == "twins":
            for i in range(1, k):
                if rng.random() < 0.5:
                    L[i] = L[i - 1][:]
        if kind == "alone":
            L = [[0.0] * d for _ in range(k)]
        u = [round(rng.uniform(0, 3), 2) if rng.random() < 0.7 else 0.0 for _ in range(k)]
        e = [round(rng.uniform(0.1, 10 if kind == "loud" else 4), 2) for _ in range(k)]
        c = [rng.randint(1, 5000) if kind == "price" else rng.randint(200, 1500) for _ in range(k)]
        g = gains(m, L, u, e)
        r = sorted((1000 * x / y for x, y in zip(g, c)), reverse=True)
        if r[0] > 0.0002 and r[0] > r[1] * 1.0015:
            break
    out.append("%d %d" % (k, d))
    for i in range(k):
        out.append("%.2f %.2f %.2f %d " % (m[i], u[i], e[i], c[i]) + " ".join("%.2f" % x for x in L[i]))
print("\n".join(out))
