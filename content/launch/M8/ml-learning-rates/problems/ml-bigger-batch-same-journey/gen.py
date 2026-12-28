import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "float")
    samples = rng.randint(n // 2, n) if n > 1 else 1
    cap = 10 ** 6 if big else 12
    b1, b2 = (rng.randint(1, min(cap, samples)) for _ in range(2))
    j1, j2 = (rng.randint(1, 64 if big else 5) for _ in range(2))
    keep = rng.randint(0, 1)
    if kind == "float":
        b2, j2, keep = rng.randint(50000, 10 ** 6), rng.choice([1, 1, 2]), 1
        samples = (samples // (b2 * j2)) * b2 * j2 + 1
    if kind == "even":
        samples = max(1, samples // (b2 * j2)) * b2 * j2
        b1 = min(b1, samples)
    epochs = rng.randint(1, 1000 if big else 30)
    warm = rng.randint(0, min(2 * epochs, 11)) / 2
    k = rng.randint(0, min(epochs, 20 if big else 4))
    drops = sorted(rng.sample(range(1, epochs + 1), k))
    out += ["%d %d %.4f %s %d %.1f" % (samples, epochs, rng.uniform(0.001, 2), rng.choice(["linear", "root"]), keep, warm)]
    out += ["%d %d %d %d" % (b1, j1, b2, j2), " ".join(map(str, [k] + drops))]
print("\n".join(out))
