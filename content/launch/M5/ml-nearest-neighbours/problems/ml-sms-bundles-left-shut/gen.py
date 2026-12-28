import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, B, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    big = kind.startswith("full")
    a, b, balls = (n, m, B) if big else (rng.randint(1, n), rng.randint(1, m), rng.randint(1, B))
    d = int(kind[4:]) if big else (1 if kind == "line" else rng.randint(1, 4))
    top = 1000 if big or kind == "real" else (30 if kind == "line" else 9)
    wide = 60 if big else max(1, top // 6)
    C = [[rng.randint(0, top) for _ in range(d)] for _ in range(balls)]
    need_r = [0] * balls
    rows = []
    for _ in range(a):
        g = rng.randrange(balls)
        x = [min(top, max(0, v + rng.randint(-wide, wide))) for v in C[g]]
        far = sum((u - v) ** 2 for u, v in zip(x, C[g]))
        r = int(far ** 0.5)
        while r * r < far:
            r += 1
        need_r[g] = max(need_r[g], r)
        rows.append(x + [g])
    out.append("%d %d %d %d" % (a, b, d, balls))
    out += [" ".join(map(str, x)) for x in rows]
    for c, r in zip(C, need_r):
        extra = rng.choice([0, 0, 1, 3, top // 2]) if not big else rng.choice([0, 0, 5])
        out.append(" ".join(map(str, c + [r + extra])))
    for _ in range(b):
        if big or rng.random() < 0.3:
            q = [min(top, max(0, v + rng.randint(-wide, wide))) for v in rng.choice(rows)[:d]]
        else:
            q = [rng.randint(0, top) for _ in range(d)]
        out.append(" ".join(map(str, q)))
print("\n".join(out))
