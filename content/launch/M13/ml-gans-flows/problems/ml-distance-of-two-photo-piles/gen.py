import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def pile(n, d, kind, shift):
    k = max(1, d // 3) if kind == "flat" else d
    mix = [[rng.uniform(-1, 1) for _ in range(d)] for _ in range(k)]
    scale = 1.5 / k ** 0.5
    still = [kind == "constant" and rng.random() < 0.5 for _ in range(d)]
    rows = []
    for _ in range(n):
        z = [rng.gauss(0, 1) for _ in range(k)]
        row = [shift[j] + (0 if still[j] else scale * sum(z[i] * mix[i][j] for i in range(k))) for j in range(d)]
        rows.append(" ".join("%.3f" % max(-10, min(10, v)) for v in row))
    return rows


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "thin")
    nn, mm, dd = (n, m, d) if full else (rng.randint(2, n), rng.randint(2, m), rng.randint(1, d))
    a = pile(nn, dd, kind, [rng.uniform(-2, 2) for _ in range(dd)])
    b = pile(mm, dd, kind, [rng.uniform(-2, 2) for _ in range(dd)])
    if kind == "same":
        b = a[:] if rng.random() < 0.5 else a + a
        rng.shuffle(b)
    out += ["%d %d %d" % (nn, len(b), dd)] + a + b
print("\n".join(out))
