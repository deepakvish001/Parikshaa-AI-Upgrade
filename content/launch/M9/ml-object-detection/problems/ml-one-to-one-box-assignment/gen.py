import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def box():
    return [rng.uniform(0, 1), rng.uniform(0, 1), rng.uniform(0.02, 0.6), rng.uniform(0.02, 0.6)]


for _ in range(t):
    full = kind.startswith("full")
    a, b = (n, m) if full else (rng.randint(1, n), rng.randint(0 if rng.random() < 0.1 else 1, m))
    k = rng.randint(1, 4)
    w = [rng.choice([0.5, 1, 2]), rng.choice([1, 2, 5]), rng.choice([1, 2, 3]), rng.choice([0.1, 0.25, 1])]
    out.append("%d %d %d %g %g %g %g" % (a, b, k, *w))
    truth = [[rng.randrange(k)] + box() for _ in range(b)]
    if kind in ("crowd", "fullcrowd"):
        spot = [0.5, 0.5, 0.2, 0.2]
        truth = [[rng.randrange(k)] + [q + rng.uniform(-0.1, 0.1) for q in spot] for _ in range(b)]
    guess = []
    for _ in range(a):
        q = box()
        if truth and rng.random() < 0.7:
            v = rng.choice(truth)
            q = [min(1, max(0, v[1] + rng.uniform(-0.1, 0.1))), min(1, max(0, v[2] + rng.uniform(-0.1, 0.1))), max(0.01, v[3] + rng.uniform(-0.1, 0.1)), max(0.01, v[4] + rng.uniform(-0.1, 0.1))]
        guess.append(q)
    if kind == "twins" and a > 1:
        guess[1] = guess[0]
    size = 400 if kind == "huge" else 2
    rows = [[max(-1000, min(1000, rng.gauss(0, size))) for _ in range(k + 1)] for _ in range(a)]
    if kind == "twins" and a > 1:
        rows[1] = rows[0]
    for r, q in zip(rows, guess):
        out.append(" ".join("%.3f" % v for v in r) + " " + " ".join("%.4f" % min(v, 1) for v in q))
    for v in truth:
        out.append("%d " % v[0] + " ".join("%.4f" % x for x in v[1:]))
print("\n".join(out))
