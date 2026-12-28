import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    kk = k if full else rng.randint(1, k)
    if kind == "odd":
        kk = rng.choice([x for x in range(3, k + 1) if x % 2])
    sizes = [kk]
    while sizes[-1] > 1:
        sizes.append((sizes[-1] + 1) // 2)
    sizes.pop()
    rounds = len(sizes)
    low = max(1, kk * rounds)
    budget = low + (rng.randint(0, low // 4) if full else rng.randint(0, 2 * low))
    need_cols = sum(budget // (s * rounds) for s in sizes)
    c = max(1, need_cols + (0 if full else rng.randint(0, 2)))
    horizon = budget + rng.choice([0, 1, 7, 500, 900000 if full else 60])
    top = 3 if kind == "tie" else (100 if full else 10)
    means = [rng.randint(0, 100 * top) / 100 for _ in range(kk)]
    if kind == "close" or kind == "fullclose":
        means = [round(top / 2 + rng.randint(-30, 30) / 100, 2) for _ in range(kk)]
    spread = top / 3
    out.append("%d %d %d %d" % (kk, c, budget, horizon))
    for m in means:
        out.append(" ".join(str(max(0, min(top, round(rng.gauss(m, spread))))) for _ in range(c)))
    out.append(" ".join("%.2f" % m for m in means))
print("\n".join(out))
