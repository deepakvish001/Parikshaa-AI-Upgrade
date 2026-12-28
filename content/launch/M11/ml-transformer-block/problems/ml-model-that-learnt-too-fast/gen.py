import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, b, l, v, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "copyfull")
    B = b if full else rng.randint(1, b)
    T = l if full else rng.randint(1, l)
    V = v if full else rng.randint(2, v)
    pad = rng.choice([0, V - 1, rng.randrange(V)])
    words = [w for w in range(V) if w != pad]
    top = {"huge": 1000, "copyfull": 900}.get(kind, 5)
    ids = []
    for _ in range(B):
        n = rng.randint(0, T) if kind != "long" else T
        ids.append([rng.choice(words) for _ in range(n)] + [pad] * (T - n))
    out.append("%d %d %d %d" % (B, T, V, pad))
    out += [" ".join(map(str, r)) for r in ids]
    for r in ids:
        for w in r:
            s = [rng.uniform(-top, top) for _ in range(V)]
            if kind in ("copy", "copyfull"):
                s[w] = top + rng.random() * 3
            out.append(" ".join("%.2f" % x for x in s))
print("\n".join(out))
