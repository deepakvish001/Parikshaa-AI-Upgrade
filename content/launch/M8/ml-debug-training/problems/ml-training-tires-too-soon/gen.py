import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, epochs, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for case in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    d = 6 if full else rng.randint(1, 5)
    E = epochs if full else rng.randint(1, epochs)
    size = 32 if full else rng.randint(1, m)
    if kind == "whole":
        size = m
    if kind == "many":
        size = rng.randint(1, max(1, m // 4))
    warm, every, gamma = rng.randint(0, 4), rng.randint(1, 4), round(rng.uniform(0.1, 0.9), 2)
    if kind == "warm":
        warm, gamma = rng.randint(2, 10), 1.0
    if kind == "cool":
        warm, every = 0, rng.randint(1, 3)
    if kind == "calm" and case % 2:
        warm, gamma = 0, 1.0
    true = [rng.uniform(-6, 6) for _ in range(d)]
    top, rows = 0.0, []
    for _ in range(m):
        x = [round(rng.uniform(-3, 3), 2) for _ in range(d)]
        top = max(top, sum(v * v for v in x))
        y = sum(a * b for a, b in zip(x, true)) + rng.gauss(0, 0.5)
        rows.append(" ".join("%.2f" % v for v in x + [max(-100.0, min(100.0, y))]))
    base = min(1.0, max(0.0001, int(rng.uniform(0.3, 1) / max(top, 0.01) * 10000) / 10000))
    out.append("%d %d %d %d" % (m, d, size, E))
    out.append("%.4f %d %d %.2f" % (base, warm, every, gamma))
    out.append(" ".join("%.2f" % rng.uniform(-10, 10) for _ in range(d)))
    out += rows
print("\n".join(out))
