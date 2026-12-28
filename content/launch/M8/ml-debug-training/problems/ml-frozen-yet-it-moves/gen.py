import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
f = lambda lo, hi, m: ["%.3f" % rng.uniform(lo, hi) for _ in range(m)]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    L = 5 if full else rng.randint(1 if kind == "mix" else 2, 3)
    phases = 5 if full else rng.randint(2, 4) if kind in ("thaw", "below") else rng.randint(1, 3)
    mu = rng.choice([0.5, 0.8, 0.9])
    decay = rng.choice([0.01, 0.1, 0.5])
    if kind == "slide":
        decay = 0
    if kind == "shrink":
        mu = 0
    lr = 0.001 if full else rng.choice([0.002, 0.01, 0.02])
    wide = [10] * L + [1] if full else [rng.randint(1, 3) for _ in range(L)] + [1]
    out.append("%d %d %d %s %s %s" % (m, L, phases, lr, mu, decay))
    out.append(" ".join(map(str, wide)))
    out += [" ".join(f(-1, 1, wide[0]) + f(-2, 4, 1)) for _ in range(m)]
    span = 0.5 if full else 1.2
    for l in range(L):
        out += [" ".join(f(-span / 2, span, wide[l + 1])) for _ in range(wide[l])]
    for p in range(phases):
        flags = [int(rng.random() < 0.5) for _ in range(L)]
        if kind == "slide" and p == 0:
            flags = [0] * L
        if kind == "thaw":
            flags = [int((l + p) % 2 == 1) for l in range(L)]
        if kind == "below":
            flags = [0] + [1] * (L - 1)
        out.append(" ".join(map(str, [40 if full else rng.randint(1, 4)] + flags)))
print("\n".join(out))
