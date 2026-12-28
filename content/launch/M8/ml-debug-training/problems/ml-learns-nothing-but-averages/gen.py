import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for case in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    d, k = (6, 3) if full else (rng.randint(1, 5), rng.randint(1, 3))
    epochs = 10 if full else rng.randint(1, 5)
    size = rng.randint(1, m)
    if full:
        size = 16
    if kind == "single":
        size = 1
    if kind == "whole":
        size = m
    true = [[rng.uniform(-6, 6) for _ in range(k)] for _ in range(d)]
    base = [rng.uniform(-10, 10) for _ in range(k)]
    top, rows = 0.0, []
    for _ in range(m):
        x = [round(rng.uniform(-3, 3), 2) for _ in range(d)]
        top = max(top, sum(v * v for v in x))
        y = [max(-100.0, min(100.0, sum(x[j] * true[j][c] for j in range(d)) + base[c] + rng.gauss(0, 0.5))) for c in range(k)]
        rows.append(" ".join("%.2f" % v for v in x + y))
    lr = max(0.0001, int(rng.uniform(0.3, 1) / (1 + top) * 10000) / 10000)
    out.append("%d %d %d %d %d %.4f" % (m, d, k, size, epochs, lr))
    out += rows
    for _ in range(d + 1):
        out.append(" ".join("%.2f" % rng.uniform(-2, 2) for _ in range(k)))
    for _ in range(epochs):
        order = list(range(m))
        if kind == "back":
            order.reverse()
        elif kind == "turn":
            s = rng.randint(0, m - 1)
            order = order[s:] + order[:s]
        elif not (kind == "calm" and case % 2):
            rng.shuffle(order)
        out.append(" ".join(map(str, order)))
print("\n".join(out))
