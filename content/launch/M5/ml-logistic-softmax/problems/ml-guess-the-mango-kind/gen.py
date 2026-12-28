import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
SCALES = [(320, 60, 1), (0.0125, 0.003, 5), (110, 14, 1), (16.5, 2.4, 2), (45000, 9000, 0), (0.62, 0.11, 3), (7.1, 0.8, 2)]
out = [str(t)]
SHARED, OWN = 0.8, 0.6
for case in range(t):
    big = kind == "full"
    a = n if big else rng.randint(max(200, n // 2), max(200, n))
    q = m if big else rng.randint(30, max(30, m))
    K = rng.randint(4, 6) if big else 2 if kind == "two" else rng.randint(3, 5)
    d = rng.randint(5, 7) if big else rng.randint(4, 5)
    if d == K:
        d += 1
    scales = rng.sample(SCALES, d)
    if kind == "wide" or case == 0:
        scales[0], scales[1] = SCALES[4], SCALES[1]
        for j in range(2, d):
            scales[j] = [SCALES[0], SCALES[2], SCALES[3], SCALES[5], SCALES[6]][j - 2]
    turn = rng.uniform(0, 6)
    # u[0] is what all measurements share (a big mango is big in everything); it says little about the kind
    V = [[rng.gauss(0, 0.3), 3 * math.cos(turn + 2 * math.pi * k / K), 3 * math.sin(turn + 2 * math.pi * k / K)] + [rng.gauss(0, 0.5) for _ in range(d - 3)] for k in range(K)]
    sign = [1] + [rng.choice([1, 1, -1]) for _ in range(d - 1)]
    lift = [rng.uniform(-0.7, 0.7) for _ in range(K)]
    if kind == "two":
        V[0][1] = V[0][2] = 2.1
        V[1] = [-v for v in V[0]]
        lift = [0.4, -0.4]

    def scores(u):
        return [2 * (lift[k] + sum(p * v for p, v in zip(V[k], u))) for k in range(K)]

    def show(u):
        parts = []
        for j in range(d):
            mid, wide, places = scales[j]
            v = sign[j] * (SHARED * u[0] + OWN * u[(j + 1) % d])
            if kind == "still" and j == d - 2:
                v = 0.0
            parts.append("%.*f" % (places, max(0, mid + wide * v)))
        return " ".join(parts)

    rows = []
    for _ in range(a):
        u = [max(-3, min(3, rng.gauss(0, 1))) for _ in range(d)]
        if kind == "still":
            u[-1] = 0.0
        s = [v - math.log(-math.log(rng.random() * 0.999998 + 0.000001)) for v in scores(u)]
        rows.append((s.index(max(s)) + 1, show(u)))
    if kind == "sorted":
        rows.sort()
    fav = rng.randrange(K)
    fresh, tries = [], 0
    while len(fresh) < q:
        tries += 1
        u = [max(-3, min(3, rng.gauss(0, 1))) for _ in range(d)]
        if kind == "still":
            u[-1] = 0.0
        s = scores(u)
        top = sorted(s)[::-1]
        best = s.index(top[0])
        if tries < 60 * q and (top[0] - top[1] < 3.5 or (best != fav and rng.random() < 0.6)):
            continue
        fresh.append(show(u))
    out.append("%d %d %d %d" % (a, d, K, q))
    out += [r + " %d" % k for k, r in rows]
    out += fresh
print("\n".join(out))
