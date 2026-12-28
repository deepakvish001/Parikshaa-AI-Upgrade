import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]
NAMES = ["linear", "relu", "tanh", "sigmoid"]
out = [str(t)]
for _ in range(t):
    m, n = rng.randint(1, 4), rng.randint(1, 5)
    sizes = [rng.randint(1, top) for _ in range(m + 1)]
    acts = [rng.choice(NAMES) for _ in range(m)]
    flags = [rng.randint(0, 1) for _ in range(m)]
    if kind == "square":
        sizes = [sizes[0]] * (m + 1)
    elif kind == "nobias":
        flags = [0] * m
    elif kind == "strong":
        acts = [rng.choice(["tanh", "sigmoid"]) for _ in range(m)]
    elif kind == "deep":
        m, n = 6, 40
        sizes = [rng.randint(top // 2, top) for _ in range(7)]
        acts = [rng.choice(NAMES) for _ in range(6)]
        flags = [1, 0, 1, 0, 0, 1]
    elif kind == "full":
        m, n, sizes = 3, 150, [100, 128, 110, 90]
        acts, flags = ["relu", "tanh", "linear"], [1, 0, 1]
    out += ["%d %d" % (m, n), " ".join(map(str, sizes)), " ".join(acts), " ".join(map(str, flags))]
    flat = []
    for k in range(m):
        size = 200 if kind == "strong" else 2.0 / sizes[k] ** 0.5
        flat += ["%.4f" % rng.uniform(-size, size) for _ in range(sizes[k] * sizes[k + 1])]
        flat += ["%.4f" % rng.uniform(-1, 1) for _ in range(sizes[k + 1] * flags[k])]
    out.append(" ".join(flat))
    for _ in range(n):
        out.append(" ".join("%.4f" % rng.uniform(-3, 3) for _ in range(sizes[0])))
print("\n".join(out))
