import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, draws, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    N = size if kind == "full" else rng.randint(1, size)
    n = draws if kind == "full" else rng.randint(1, draws)
    c = rng.randint(-5, min(5, n - 1))
    if kind == "few":
        n = rng.randint(1, 2)
        c = rng.randint(-5, n - 1)
    if kind == "near":
        c = min(5, n - 1)
    top = 3 if kind == "repeat" else 10000
    base = rng.randint(-9000, 9000) if kind == "shift" else 0
    values = [(base + rng.randint(-50, 50)) / 10 if kind == "shift" else rng.randint(-top, top) / 10 * (10 if kind == "repeat" else 1) for _ in range(N)]
    out += ["%d %d %d" % (N, n, c), " ".join("%.1f" % v for v in values)]
print("\n".join(out))
