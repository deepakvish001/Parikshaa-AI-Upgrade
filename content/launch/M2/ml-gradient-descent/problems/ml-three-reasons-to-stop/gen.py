import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    n = m if kind in ("full", "late") else rng.randint(1, m)
    e = d if kind in ("full", "late") else rng.randint(1, d)
    patience = rng.randint(1, 4) if kind != "late" else rng.randint(20, 60)
    if kind == "full":
        patience = 30
    tol_gain = rng.randint(5, 20) / 100 + 0.0000005
    odds = {"full": [0.7, 0.8, 1], "late": [0.9, 0.95, 1], "jumpy": [0.4, 0.95, 1]}.get(kind, [0.55, 0.7, 1])
    loss = [500.0]
    for _ in range(n - 1):
        r = rng.random()
        if r < odds[0]:
            step = rng.choice([0, rng.uniform(0, tol_gain * 0.9), rng.uniform(0, tol_gain * 0.9)])
        elif r < odds[1]:
            step = -rng.uniform(0.001, 0.3)
        else:
            step = rng.uniform(tol_gain * 1.1, 0.5)
        loss.append(max(0.0, round(loss[-1] - step, 6)))
    rows = []
    for i in range(n):
        size = 3 * (1 - i / (n + 1)) + 0.2
        rows.append([round(rng.uniform(-size, size), 6) for _ in range(e)])
    lengths = [sum(v * v for v in r) ** 0.5 for r in rows]
    # tol_slope: just above the length of a late step, or so small that it never holds
    tol_slope = 0.0000015
    if kind not in ("jumpy", "full") and rng.random() < 0.7:
        low = min(lengths[: rng.randint(1, n)])
        tol_slope = round(low * rng.uniform(1.01, 1.3), 6) + 0.0000005
    cap = n - 1 if kind in ("full", "late") or rng.random() < 0.5 else rng.randint(0, n - 1)
    if kind == "same":
        run, hit = 0, None
        for i in range(1, n):
            fall = loss[i - 1] - loss[i]
            run = run + 1 if 0 <= fall < tol_gain else 0
            if run >= patience:
                hit = i
                break
        if hit is not None:
            cap = hit
            tol_slope = 0.0000015
            if rng.random() < 0.5:
                rows[hit] = [0.0] * e
                lengths[hit] = 0.0
    while any(abs(x - tol_slope) < 0.0000001 for x in lengths):
        tol_slope += 0.000001
    out.append("%d %d %d %d %.7f %.7f" % (n, e, patience, cap, tol_slope, tol_gain))
    out.append(" ".join("%.6f" % v for v in loss))
    out += [" ".join("%.6f" % v for v in r) for r in rows]
print("\n".join(out))
