import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, K, m, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    k = K if kind in ("full", "tiny", "huge") else rng.randint(1, K)
    dd = d if kind in ("full", "tiny", "huge") else rng.randint(1, d)
    blend = {"own": "0", "shared": "1"}.get(kind) or rng.choice(["0.1", "0.25", "0.5", "0.7", "0.9"])
    unit = {"tiny": 1e-5, "huge": 1e5}.get(kind, 1.0)
    least = dd + 3 if kind in ("own", "tiny", "huge", "full") else 2
    sizes = [least + (rng.randint(0, n) if kind != "full" else n) for _ in range(k)]
    if kind == "few":
        sizes = [rng.randint(2, 4) for _ in range(k)]
        sizes[0] += dd + 4
    elif kind in ("mix", "shared"):
        sizes[0] += dd + 2
    centres = [[rng.gauss(0, 1.2) for _ in range(dd)] for _ in range(k)]
    wide = [rng.choice([0.3, 0.6, 1.0]) for _ in range(k)]
    lean = [rng.uniform(-0.8, 0.8) for _ in range(k)]

    def row(c):
        z = [rng.gauss(0, 1) for _ in range(dd)]
        return " ".join("%.*f" % (9 if unit < 1 else 3 if unit == 1 else 1, unit * (centres[c][i] + wide[c] * (z[i] + (lean[c] * z[i - 1] if i else 0)))) for i in range(dd))

    kinds = [c for c in range(k) for _ in range(sizes[c])]
    rng.shuffle(kinds)
    q = m if kind in ("full", "tiny", "huge") else rng.randint(1, m)
    out.append("%d %d %d %d %s" % (len(kinds), dd, k, q, blend))
    out += [row(c) for c in kinds]
    out.append(" ".join(map(str, kinds)))
    out += [row(rng.randrange(k)) for _ in range(q)]
print("\n".join(out))
