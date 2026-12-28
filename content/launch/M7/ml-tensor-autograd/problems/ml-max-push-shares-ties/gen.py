import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind == "wide":
        shape = [size // 50, 50]
    elif kind == "deep":
        shape = [5, size // 50, 2, 5]
    else:
        d = rng.randint(1, 4)
        shape = [rng.randint(1, size) for _ in range(d)]
        if kind == "thin":
            shape[rng.randrange(d)] = 1
    d, n = len(shape), 1
    for s in shape:
        n *= s
    m = q if kind in ("wide", "deep") else rng.randint(1, q)
    span = {"same": 0, "tie": 1, "thin": 2, "mix": 3}.get(kind, 40)
    if kind == "real":
        vals = ["%.2f" % rng.uniform(-1000, 1000) for _ in range(n)]
    else:
        base = rng.randint(-5, 5)
        vals = [str(base + rng.randint(0, span)) for _ in range(n)]
    out += [" ".join(map(str, [d] + shape + [m])), " ".join(vals)]
    for _ in range(m):
        k = rng.randint(1 if kind in ("wide", "deep") else 0, d if kind != "wide" else 1)
        axes = rng.sample(range(d), k)
        left = 1
        for a in range(d):
            if k and a not in axes:
                left *= shape[a]
        if kind in ("wide", "deep") and left > 300:
            axes, left = [0] + ([1] if kind == "deep" else []), (50 if kind == "wide" else 10)
        word = ",".join(str(a - d if rng.random() < 0.5 else a) for a in axes) or "all"
        out.append(word + " " + rng.choice(["keep", "drop"]))
        out.append(" ".join(str(rng.randint(-9, 9) or 7) if kind != "real" else "%.2f" % rng.uniform(-1000, 1000) for _ in range(left)))
print("\n".join(out))
