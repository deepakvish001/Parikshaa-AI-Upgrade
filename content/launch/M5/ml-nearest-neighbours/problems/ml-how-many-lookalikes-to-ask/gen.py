import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "fulltwin") else rng.randint(2, n)
    d, C = (6, 6) if kind in ("full", "fulltwin") else (rng.randint(1, 4), rng.randint(1, 5))
    K = m - 1 if kind in ("full", "fulltwin") or rng.random() < 0.5 else rng.randint(1, m - 1)
    out.append("%d %d %d %d" % (m, d, C, K))
    mid = [[rng.randint(200, 800) for _ in range(d)] for _ in range(C)]
    rows = []
    for i in range(m):
        c = rng.randrange(C)
        if kind in ("full", "real", "fulltwin"):
            x = [min(1000, max(0, int(rng.gauss(v, 170)))) for v in mid[c]]
        else:
            x = [rng.randint(0, 3 if kind == "tie" else 9) for _ in range(d)]
        if rows and kind in ("twin", "fulltwin") and rng.random() < 0.5:
            x = list(rng.choice(rows)[:d])
        rows.append(x + [c])
    out += [" ".join(map(str, row)) for row in rows]
print("\n".join(out))
