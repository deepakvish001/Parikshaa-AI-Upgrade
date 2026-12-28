import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k0, d0, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    k = k0 if kind == "full" else rng.randint(2, k0)
    d = d0 if kind == "full" else rng.randint(1, d0)
    top = rng.choice([1, 3, 9]) if kind == "small" else rng.choice([5, 60, 999])
    if kind == "walls":
        x = [rng.choice([0, 255, 0, 255, 3, 250]) for _ in range(d)]
    else:
        x = [rng.randint(0, 255) for _ in range(d)]
    y = rng.randrange(k)
    W = [[rng.randint(-top, top) for _ in range(d)] for _ in range(k)]
    if kind == "uneven":
        for j in range(k):
            if j != y:
                keep = rng.choice([0.05, 0.3, 1.0])
                W[j] = [W[j][i] if rng.random() < keep else W[y][i] for i in range(d)]
    b = []
    for j in range(k):
        full = sum(abs(p - q) * (255 - c if p > q else c) for p, q, c in zip(W[j], W[y], x))
        lead = int(full * rng.choice([0, 0.02, 0.1, 0.3, 0.7, 0.98, 1, 1.1])) if j != y else 0
        if kind != "full" and rng.random() < 0.3 and j != y:
            lead += 1
        b.append(-lead - sum(p * c for p, c in zip(W[j], x)))
    push = rng.randint(-50, 50)
    out += ["%d %d %d" % (k, d, y), " ".join(map(str, x))]
    out += [" ".join(map(str, r + [q + push])) for r, q in zip(W, b)]
print("\n".join(out))
