import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, K, B, R, n, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        k, b, r, m = K, B, R, n
    else:
        k, b, r, m = rng.randint(1, K), rng.randint(1, B), rng.randint(1, R), rng.randint(1, n)
    if kind == "onemodel":
        b = 1
    if kind == "onescale":
        r = 1
    if kind == "square":
        b = m
    true = [rng.uniform(150, 600) for _ in range(m)]
    shake = rng.choice([0.5, 3, 12])
    out.append("%d %d %d %d" % (k, b, r, m))
    rows = []
    for q in range(k):
        wide = rng.uniform(2, 40)
        off = [rng.uniform(-30, 30) for _ in range(m)]
        if kind == "cancel":
            off = [(-1) ** i * rng.uniform(10, 60) for i in range(m)]
        block = [[true[i] + off[i] + rng.gauss(0, wide) for i in range(m)] for _ in range(b)]
        if kind == "twin" and q and rng.random() < 0.6:
            block = [list(x) for x in rows[-b:]]
            rng.shuffle(block)
        rows += block
    rows += [[v + rng.gauss(0, shake) for v in true] for _ in range(r)]
    out += [" ".join("%.1f" % max(0.0, min(1000.0, v)) for v in row) for row in rows]
print("\n".join(out))
