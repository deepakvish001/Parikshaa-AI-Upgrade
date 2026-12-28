import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["sigmoid", "tanh", "relu"]
out = [str(t)]
for i in range(t):
    m = n if kind in ("full", "far") else rng.randint(1, n)
    name = names[(i + seed) % 3]
    wide = {"near": 3, "middle": 30, "full": 1000, "far": 1000, "wide": 1000, "tiny": 0.05}[kind]
    row = [round(rng.uniform(-wide, wide), 4) for _ in range(m)]
    if kind == "far":
        row = [rng.choice([-1, 1]) * round(rng.uniform(700, 1000), 4) for _ in range(m)]
    out += ["%s %d" % (name, m), " ".join("%.4f" % v for v in row)]
print("\n".join(out))
