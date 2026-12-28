import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
left = 20000 // t
for _ in range(t):
    N = n if kind in ("full", "many", "lopsided") else rng.randint(1, n)
    d = 5 if kind == "full" else rng.randint(1, 5)
    if kind == "many":
        d = 2
    if kind == "equal":
        size, m = rng.randint(1, 4), rng.randint(1, 8)
        sizes = [size] * m
        N = size * m
    else:
        m = {"full": 40, "many": min(N, 400), "lopsided": 9}.get(kind, rng.randint(1, min(N, 12)))
        m = min(m, N)
        if kind == "lopsided":
            sizes = [1] * (m - 1) + [N - m + 1]
            rng.shuffle(sizes)
        else:
            cuts = sorted(rng.sample(range(1, N), m - 1))
            sizes = [b - a for a, b in zip([0] + cuts, cuts + [N])]
    m = len(sizes)
    group = {"full": 7, "many": 9, "lopsided": rng.randint(2, 5)}.get(kind, rng.randint(1, 5))
    if kind == "beyond":
        group = m + rng.randint(1, 50)
    epochs = {"full": 100, "many": 40, "lopsided": 12}.get(kind, rng.randint(1, 5))
    epochs = max(1, min(epochs, left // m))
    rate = round(rng.uniform(0.02, 0.24 / d), 3)
    out.append("%d %d %d %d %d %s" % (N, d, m, group, epochs, rate))
    out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(d)))
    out.append(" ".join(map(str, sizes)))
    true = [rng.uniform(-2, 2) for _ in range(d)]
    for i in range(N):
        x = [round(rng.uniform(-1.5, 1.5), 2) for _ in range(d)]
        y = sum(a * b for a, b in zip(true, x)) + rng.gauss(0, 1) + 2 * i / N
        out.append(" ".join("%.2f" % v for v in x + [max(-9, min(9, y))]))
print("\n".join(out))
