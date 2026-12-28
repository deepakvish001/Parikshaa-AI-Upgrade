import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind == "full"
    epochs = n if big or kind == "creep" else rng.randint(1, n)
    d = 6 if big else rng.randint(1, 3)
    patience = rng.randint(1, 5)
    least = rng.choice([0, 0, 1, 2, 4])
    now = rng.randint(30, 80)
    losses = []
    if kind == "creep":
        least, patience = 4, rng.randint(5, 9)
    if big:
        now, least, patience = 15000, rng.choice([0, 1]), 2000
    if kind == "long":
        patience = epochs + rng.randint(0, 2)
    for _ in range(epochs):
        if kind == "creep":
            now = max(0, now - rng.choice([0, 1, 1, 2]))
        elif big:
            now = max(0, min(16000, now + rng.choice([-6, -3, -1, 0, 1, 2])))
        else:
            now = max(0, now + rng.randint(-6, 5))
        bad = rng.random() < (0.35 if kind == "nan" else 0.5 if kind == "allnan" else 0.03)
        losses.append("nan" if bad else "%.4f" % (now / 16))
    if kind == "allnan" and rng.random() < 0.5:
        losses = ["nan"] * epochs
    out.append("%d %d %d %.4f" % (d, epochs, patience, least / 16))
    out.append(" ".join("%.2f" % (rng.randint(-500, 500) / 100) for _ in range(d)))
    for l in losses:
        out.append(l + " " + " ".join("%.2f" % (rng.randint(-99, 99) / 100) for _ in range(d)))
print("\n".join(out))
