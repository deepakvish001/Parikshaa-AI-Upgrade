import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "chain", "ladder", "wide") else rng.randint(1, n)
    rows = []
    for k in range(m):
        if k == 0 or (kind in ("mix", "full") and rng.random() < 0.2) or (kind == "wide" and k <= m // 2):
            rows.append("leaf")
            continue
        if kind == "chain":
            rows.append("tanh %d" % (k - 1) if rng.random() < 0.7 else "add %d %d" % (k - 1, k - 1))
            continue
        if kind == "ladder":
            i, j = k - 1, max(0, k - 2)
        elif kind == "wide":
            i, j = k - 1, k - 1 - m // 2
        elif kind == "near":
            i, j = max(0, k - rng.randint(1, 3)), max(0, k - rng.randint(1, 3))
        elif kind == "full":
            i, j = k - 1 if rng.random() < 0.7 else rng.randrange(k), rng.randrange(k)
        else:
            i, j = rng.randrange(k), rng.randrange(k)
        if rng.random() < 0.5:
            i, j = j, i
        rows.append("tanh %d" % i if rng.random() < 0.15 and kind != "wide" else "%s %d %d" % (rng.choice(["add", "mul"]), i, j))
    r = m - 1 if kind in ("full", "chain", "ladder", "wide") or rng.random() < 0.6 else rng.randrange(m)
    out += ["%d %d" % (m, r)] + rows
print("\n".join(out))
