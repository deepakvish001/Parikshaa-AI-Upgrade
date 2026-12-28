import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, total, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    N = n if kind in ("full", "photo") else rng.randint(1, n)
    T = total if kind in ("full", "photo") else rng.randint(1, total)
    d = 5 if kind == "full" else rng.randint(1, 4)
    batch = rng.randint(1, max(1, N // 2)) if kind != "whole" else rng.randint(N, 500)
    if kind == "full":
        batch = 16
    k = rng.randint(1, min(4, T)) if kind != "full" else 50
    if kind == "calm":
        k = 0
    saves = sorted(rng.sample(range(0, T + 1), k))
    if kind == "photo":
        saves = sorted({T - 1, T // 2})
    k = len(saves)
    warm = rng.choice([1, 3, 10, T, min(1000, 2 * T)])
    warm = max(1, min(1000, warm))
    push = rng.choice([0.5, 0.8, 0.9])
    rate = rng.choice([0.01, 0.03, 0.05])
    if kind == "late":
        push, rate = 0.0, 0.1
    out.append("%d %d %d %s %s %d %d %d %d" % (N, d, batch, rate, push, warm, rng.randint(1, 2147483646), T, k))
    out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(d)))
    for s in saves:
        out.append("%d %d" % (s, min(T, s + rng.randint(0, 9)) if kind != "photo" else T))
    true = [rng.uniform(-3, 3) for _ in range(d)]
    for _ in range(N):
        x = [round(rng.uniform(-1, 1), 2) for _ in range(d)]
        y = sum(a * b for a, b in zip(true, x)) + rng.gauss(0, 1.5)
        out.append(" ".join("%.2f" % v for v in x + [max(-9, min(9, y))]))
print("\n".join(out))
