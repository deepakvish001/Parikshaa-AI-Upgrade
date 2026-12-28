import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    d = 4 if kind == "full" else 1 if kind == "line" else rng.randint(1, 8) if kind == "deep" else rng.randint(2, 3)
    top = 1000 if kind in ("full", "deep") else 4
    num = (lambda: "%d" % rng.randint(-top, top)) if kind in ("small", "zeros", "line") else (lambda: "%.3f" % rng.uniform(-top, top))
    grads = [[num() for _ in range(d)] for _ in range(m)]
    walks = [[num() for _ in range(d)] for _ in range(m)]
    for i in range(m):
        if kind == "zeros" and rng.random() < 0.4:
            rng.choice([grads, walks])[i] = ["0"] * d
        if kind == "tiny":
            walks[i] = ["%.3f" % (rng.choice([-1, 1]) * rng.randint(1, 5) / 1000) for _ in range(d)]
        if kind == "same":
            k = rng.choice([-2, 2, 3])
            walks[i] = ["%.3f" % (k * float(v)) for v in grads[i]]
    out.append("%d %d" % (m, d))
    out += [" ".join(r) for r in grads + walks]
print("\n".join(out))
