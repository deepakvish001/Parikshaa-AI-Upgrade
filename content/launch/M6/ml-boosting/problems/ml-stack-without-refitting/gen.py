import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        m, d, K, B, q = 800, 150, 400, 6, 50
    elif kind == "many":
        m, d, K, B, q = n, 10, n // 3, 6, 10
    elif kind == "halves":
        m, d, K, B, q = n, 60, 2, 6, 10
    else:
        m, B, q = rng.randint(3, n), rng.randint(2, 4), rng.randint(1, 3)
        d = rng.randint(m, m + 2) if kind == "wide" else rng.randint(1, 4)
        K = m if kind == "alone" else rng.randint(2, max(2, m // 2))
    lams = []
    while len(lams) < B:
        v = round(10 ** rng.uniform(0, 3 if kind != "full" else 4), 1)
        if v not in lams:
            lams.append(v)
    out += ["%d %d %d %d %d %d" % (m, d, K, B, q, rng.choice([1, 2, 10])), " ".join("%.1f" % v for v in lams)]
    base = [rng.gauss(0, 6 / d ** 0.5) for _ in range(d)]
    own = [[b + rng.gauss(0, 5 / d ** 0.5) for b in base] for _ in range(K)]
    place = [[rng.gauss(0, 1.5) for _ in range(d)] for _ in range(K)]
    names = list(range(K)) + [rng.randrange(K) for _ in range(m - K)]
    rng.shuffle(names)
    for v in names:
        row = [round(max(-10, min(10, c + rng.gauss(0, 1))), 1) for c in place[v]]
        y = sum(a * b for a, b in zip(row, own[v])) + rng.gauss(0, 3)
        out.append("%s %.1f %d" % (" ".join("%.1f" % c for c in row), max(-100, min(100, y)), v))
    for _ in range(q):
        out.append(" ".join("%.1f" % max(-10, min(10, rng.gauss(0, 2))) for _ in range(d)))
print("\n".join(out))
