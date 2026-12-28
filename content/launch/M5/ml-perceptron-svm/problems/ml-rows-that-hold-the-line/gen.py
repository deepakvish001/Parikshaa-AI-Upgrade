import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A
import math


def build():
    full = kind == "big"
    c = d if full else rng.randint(1, d)
    a = max(1, (n if full else rng.randint(2, n)) // 2)
    w = [rng.gauss(0, 1) for _ in range(c)]
    size = rng.uniform(0.7, 2.5)
    norm = math.sqrt(sum(v * v for v in w))
    w = [v * size / norm for v in w]
    b = rng.uniform(-3, 3)
    sq = size * size

    def at(score):
        x = [rng.uniform(-3, 3) for _ in range(c)]
        s = (score - b - sum(p * v for p, v in zip(x, w))) / sq
        return [p + s * v for p, v in zip(x, w)]

    mode = kind if kind in ("free", "none", "onlyfull") else rng.choice(["free", "none"])
    held = a if mode == "onlyfull" else max(1, a // 2 if full else rng.randint(1, a))
    rows = []
    pairs = []
    for k in range(held):
        u, v = rng.uniform(-1.4, 0.9), rng.uniform(-0.9, 1.4)
        if u - v < 0.1:
            u, v = 0.6, -0.5
        pairs.append([u, v, rng.uniform(0.2, 2)])
    if mode == "free":
        many = held if rng.random() < 0.2 else max(1, held // 3)
        for k in range(many):
            pairs[k][0], pairs[k][1] = 1.0, -1.0
    whole = sum((u - v) * m for u, v, m in pairs) / sq
    for k, (u, v, m) in enumerate(pairs):
        m = max(0.0002, m / whole)
        for score, y in ((u, 1), (v, -1)):
            p = at(score)
            m = round(m, 6)
            top = m
            if mode == "free" and k < many:
                top = round(m + rng.uniform(0.01, 3), 6)
            rows.append(p + [y, m, max(top, 0.001) if top != m else m])
    for k in range(max(0, a - held)):
        for y in (1, -1):
            rows.append(at(y * (1.03 + rng.expovariate(1))) + [y, 0, round(rng.uniform(0.1, 3), 6)])
    if len(rows) > 2 and rng.random() < 0.5 and mode != "onlyfull" and rows[-1][-2] == 0:
        rows.pop()
    for r in rows:
        r[:c] = [round(v, 4) for v in r[:c]]
        if r[-2] == r[-1] and r[-1] < 0.001:
            return None
    # the learner's answer, to keep full rows away from score 0
    w = [sum(r[-2] * r[-3] * r[j] for r in rows) for j in range(c)]
    own = [r[-3] - sum(p * v for p, v in zip(r, w)) for r in rows]
    free = [e for e, r in zip(own, rows) if 0 < r[-2] < r[-1]]
    if free:
        b = sum(free) / len(free)
    else:
        lo = max(e for e, r in zip(own, rows) if (r[-2] == 0) == (r[-3] == 1))
        hi = min(e for e, r in zip(own, rows) if (r[-2] == 0) != (r[-3] == 1))
        if lo > hi:
            return None
        b = (lo + hi) / 2
    for e, r in zip(own, rows):
        if r[-2] == r[-1] and abs(r[-3] * (b + r[-3] - e)) < 0.001:
            return None
    if any(abs(v) > 100 for r in rows for v in r):
        return None
    rng.shuffle(rows)
    return ["%d %d" % (len(rows), c)] + [" ".join(map(str, r)) for r in rows]


out = [str(t)]
for _ in range(t):
    case = None
    while case is None:
        case = build()
    out += case
print("\n".join(out))
