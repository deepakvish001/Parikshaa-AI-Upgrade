import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    made = kind in ("full", "made")
    if kind == "full":
        N, C, H, W = [(8, 48, 125, 125), (512, 24, 20, 24)][seed % 2]
    else:
        N, C = rng.randint(1, 3), rng.choice([1, 2, 3, 4, 6, 8][:size])
        H, W = (1, 1) if kind == "dots" else (rng.randint(1, 3), rng.randint(1, 4))
    cuts = [g for g in range(1, C + 1) if C % g == 0]
    ask = rng.sample(cuts, min(len(cuts), rng.randint(1, 4)))
    if kind == "full":
        ask = [1, 4, C // 2, C]
    if kind == "middle":
        ask = [g for g in cuts if 1 < g < C] or [1]
    out.append("%d %d %d %d %s" % (N, C, H, W, rng.choice(["0.00001", "0.001", "0.1", "1"])))
    out.append(" ".join(map(str, [len(ask)] + ask)))
    out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(C)))
    out.append(" ".join("%.2f" % rng.uniform(-4, 4) for _ in range(C)))
    if made:
        out.append("made %d %d" % (rng.randint(1, 1000), rng.randint(1, 1000)))
        continue
    out.append("given")
    for _ in range(N):
        bright = rng.uniform(-50, 50)
        for c in range(C):
            loud, base = rng.choice([0.1, 1, 20]), bright + rng.uniform(-20, 20)
            if kind == "flat" and rng.random() < 0.6:
                loud, base = 0, bright
            out.append(" ".join("%.2f" % (base + loud * rng.gauss(0, 1)) for _ in range(H * W)))
print("\n".join(out))
