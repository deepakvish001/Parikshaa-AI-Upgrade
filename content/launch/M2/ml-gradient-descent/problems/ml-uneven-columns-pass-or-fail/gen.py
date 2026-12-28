import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    d = rng.randint(5, 8) if kind == "wide" else rng.randint(2, 4)
    scale = [10 ** rng.uniform(-3, 3) for _ in range(d)]
    scale[rng.randrange(d)] = 10 ** rng.uniform(2, 3)
    middle = [s * rng.uniform(-60, 60) for s in scale]
    still = rng.randrange(d) if kind == "still" else -1
    u = [rng.choice([-1, 1]) * rng.uniform(0.7, 1.3) for _ in range(d)]
    if still >= 0:
        u[still] = 0.0
    size = sum(v * v for v in u) ** 0.5
    u = [v / size for v in u]
    cut = rng.choice([-1, 1]) * rng.uniform(1.0, 1.3) if kind == "rare" else rng.uniform(-0.4, 0.4)

    def draw(side, gap):
        while True:
            z = [rng.gauss(0, 1) for _ in range(d)]
            s = sum(a * b for a, b in zip(z, u)) - cut
            if abs(s) >= gap and (side is None or (s > 0) == side):
                return z, int(s > 0)

    def show(z):
        return " ".join("%.8g" % (middle[j] if j == still else middle[j] + scale[j] * z[j]) for j in range(d))

    rows = [draw(None, 0.05) for _ in range(n - 2)] + [draw(True, 0.05), draw(False, 0.05)]
    flips = set(rng.sample(range(n - 2), int(0.04 * n)))
    rng.shuffle(rows)
    labels = [1 - v if i in flips else v for i, (_, v) in enumerate(rows)]
    if len(set(labels)) == 1:
        labels[0] = 1 - labels[0]
    share = rng.choice([0, 1]) if kind in ("side", "wide") else 0.5
    news = [draw(rng.random() < share, 0.5)[0] for _ in range(q)]
    out.append("%d %d %d" % (n, d, q))
    out += [show(z) + " %d" % v for (z, _), v in zip(rows, labels)]
    out += [show(z) for z in news]
print("\n".join(out))
