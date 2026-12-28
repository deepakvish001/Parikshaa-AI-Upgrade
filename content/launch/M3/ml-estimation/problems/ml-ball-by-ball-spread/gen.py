import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, books, work, batch, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
LIMIT = 10 ** 15
for _ in range(t):
    k = books if kind == "full" else rng.randint(1, books)
    if kind in ("grow", "join"):
        k = max(k, 2)
    q = work if kind in ("full", "single", "grow") else rng.randint(1, work)
    base = {"near": 0, "far": 99999000, "single": 99990000, "full": 99990000, "grow": 99999000}.get(kind)
    wide = rng.choice([3, 90, 900])
    seen = [0] * (k + 1)
    rows = []
    for step in range(q - 1):
        i = rng.randint(1, k)
        dice = rng.random()
        if kind == "grow" and step >= 2 * k:
            a, b = step % 2 + 1, (step + 1) % 2 + 1
            if seen[a] + seen[b] <= LIMIT:
                seen[a] += seen[b]
                rows.append("join %d %d" % (a, b))
                continue
            dice = 0.9
        low = {"join": 0.6, "single": 0.02, "full": 0.2}.get(kind, 0.3)
        if dice < low and k > 1:
            j = rng.choice([x for x in range(1, k + 1) if x != i])
            if seen[i] + seen[j] <= LIMIT:
                seen[i] += seen[j]
                rows.append("join %d %d" % (i, j))
                continue
        if dice > 0.8 and kind != "full" or dice > 0.98:
            rows.append("ask %d" % i)
            continue
        m = batch if kind == "full" else rng.randint(1, batch)
        start = base if base is not None else rng.choice([0, 5000, 99999000])
        seen[i] += m
        rows.append("add %d %d %s" % (i, m, " ".join("%.2f" % (start + rng.uniform(0, wide)) for _ in range(m))))
    rows.append("ask %d" % rng.randint(1, min(k, 2)))
    out.append("%d %d" % (k, q))
    out += rows
print("\n".join(out))
