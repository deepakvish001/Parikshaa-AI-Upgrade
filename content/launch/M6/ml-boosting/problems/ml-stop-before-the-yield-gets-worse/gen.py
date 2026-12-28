import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, r, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "creep")
    m = k if full else rng.randint(1, k)
    n = r if full else rng.randint(1, r)
    patience = rng.randint(max(1, n // 20), max(1, n // 4)) if full else rng.randint(1, 5)
    gain = rng.choice(["0", "0.1", "0.2", "0.5"]) if not full else "0.01"
    if kind == "creep":
        gain, patience = "0.0050", 6
    out.append("%d %d %d %s" % (m, n, patience, gain))
    for _ in range(m):
        row = []
        turn = rng.randint(n // 4, n) if full else 0
        v = 9.0
        for i in range(n):
            if kind == "full":
                e = 3 + 5 * 0.5 ** (12.0 * i / n) + max(0, i - turn) * 2.0 / n + rng.gauss(0, 0.03)
                word = "%.4f" % max(0, e)
            elif kind == "creep":
                v -= rng.choice([0.0010, 0.0010, 0.0020, 0]) if i < turn else -0.0010
                word = "%.4f" % max(0, v)
            elif kind == "step":
                v -= rng.choice([0.1, 0.1, 0.2, 0, -0.1])
                word = "%.1f" % max(0, v)
            else:
                word = "%.1f" % (rng.randint(0, 12) / 10)
            odd = 0.4 if kind == "broken" else (0.002 if full else 0.05)
            if rng.random() < odd:
                word = rng.choice(["nan", "inf", "-inf"])
            row.append(word)
        out.append(" ".join(row))
print("\n".join(out))
