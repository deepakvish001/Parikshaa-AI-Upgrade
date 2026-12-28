import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, n, kmax, T, kind = A[1], A[2], A[3], A[4], A[5]
out = [str(r)]
for _ in range(r):
    full = kind.startswith("full")
    N = n if full else rng.randint(1, n)
    K = kmax if full else rng.randint(2, kmax)
    steps = T if full else rng.randint(1, T)
    which = "mix" if kind in ("mix", "fullmix") else "blank" if kind in ("blank", "fullblank") else rng.choice(["mix", "blank"])
    betas = []
    for s in range(steps):
        v = rng.choice([0.01, 0.05, 0.1, 0.3]) * (0.5 + rng.random())
        if kind == "stiff" and rng.random() < 0.4:
            v = rng.choice([0, 0, 1])
        betas.append(round(v, 4))
    out += ["%s %d %d %d" % (which, K, steps, N), " ".join("%.4f" % v for v in betas)]
    spread = 400 if kind in ("steep", "fullblank") else 2
    for _ in range(N):
        t = rng.randint(1, steps)
        clean = rng.randrange(K if which == "mix" else K - 1)
        worn = clean
        for v in betas[:t]:
            if rng.random() < v:
                worn = rng.randrange(K) if which == "mix" else K - 1
        scores = [max(-1000, min(1000, rng.gauss(0, spread))) for _ in range(K)]
        if rng.random() < 0.5:
            scores[clean] = min(1000, scores[clean] + spread)
        out.append("%d %d %d " % (t, clean, worn) + " ".join("%.3f" % v for v in scores))
print("\n".join(out))
