import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    if kind == "square":
        k = [1.0] * 4
    elif kind == "usual":
        k = [10.0, 10.0, 5.0, 5.0]
    else:
        k = [round(rng.uniform(1, 20), 1) for _ in range(4)]
    limit = 4.135 if kind in ("full", "usual") else round(rng.uniform(0.1, 2), 3)
    out.append("%d %.1f %.1f %.1f %.1f %.3f" % (m, k[0], k[1], k[2], k[3], limit))
    for _ in range(m):
        aw = rng.uniform(5, 300)
        ah = aw if kind == "square" else rng.uniform(5, 300)
        ax, ay = rng.uniform(-100, 2000), rng.uniform(-100, 2000)
        box = [ax + rng.gauss(0, 0.5) * aw, ay + rng.gauss(0, 0.5) * ah, min(2000, max(0.5, aw * 2.718 ** rng.gauss(0, 0.6))), min(2000, max(0.5, ah * 2.718 ** rng.gauss(0, 0.6)))]
        d = [rng.gauss(0, 0.6) * k[0], rng.gauss(0, 0.6) * k[1], rng.gauss(0, 1) * k[2], rng.gauss(0, 1) * k[3]]
        if rng.random() < 0.15:
            d[rng.choice([2, 3])] = rng.uniform(-1000, 1000)
        out.append(" ".join("%.2f" % v for v in [ax, ay, aw, ah] + box) + " " + " ".join("%.3f" % v for v in d))
print("\n".join(out))
