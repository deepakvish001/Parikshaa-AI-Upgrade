import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "top") else rng.randint(1, n)
    bonus = 0 if kind == "plain" else rng.randint(1, 20)
    got, paper = [], []
    for _ in range(m):
        o = rng.choice([10, 20, 25, 40, 50, 80, 100]) if kind == "mix" else rng.randint(1, 1000)
        low = 0.8 if kind == "top" else 0.0
        g = min(o * 10, int(o * 10 * (low + (1 - low) * rng.random()) + 0.5))
        if rng.random() < 0.08:
            g = rng.choice([0, o * 10])
        got.append("%.1f" % (g / 10))
        paper.append(o)
    out += ["%d %d" % (m, bonus), " ".join(got), " ".join(map(str, paper))]
print("\n".join(out))
