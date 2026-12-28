import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, P, M, n, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    p = P if kind in ("full", "deep") else rng.randint(2, P)
    m = M if kind in ("full", "deep") else rng.randint(p, max(p, M))
    nn = n if kind in ("full", "deep") else rng.randint(1, n)
    fall = {"steep": 0.35, "deep": 0.6}.get(kind, 0.8)
    look = [1.0]
    for _ in range(p - 1):
        look.append(look[-1] * min(1.0, fall * rng.uniform(0.8, 1.2)))
    shows = 40000 if kind in ("full", "deep") else rng.choice([20, 100, 1000])
    up = [int(shows * look[k] * 0.4) for k in range(p - 1)]
    down = [int(shows * look[k + 1] * 0.4) for k in range(p - 1)]
    if kind == "flat":
        up = [rng.randint(0, 2) for _ in up]
        down = [rng.randint(0, 2) for _ in down]
    like = [rng.uniform(0.05, 0.9) for _ in range(m)]
    home = [rng.randint(1, p) for _ in range(m)]
    hidden = set(rng.sample(range(m), m // 5)) if kind != "flat" else set()
    pool = [c for c in range(m) if c not in hidden]
    card, place, click = [], [], []
    for _ in range(nn):
        c = rng.choice(pool)
        q = home[c] if rng.random() < 0.8 else rng.randint(1, p)
        card.append(c)
        place.append(q)
        click.append(1 if rng.random() < like[c] * look[q - 1] else 0)
    cap = rng.choice([1, 2, 3.5, 5, 10, 25]) if kind != "full" else 12.5
    out.append("%d %d %d %g" % (p, m, nn, cap))
    out += [" ".join(map(str, v)) for v in (up, down, card, place, click)]
print("\n".join(out))
