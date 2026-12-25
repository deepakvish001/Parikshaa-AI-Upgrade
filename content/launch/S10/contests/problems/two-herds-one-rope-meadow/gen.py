import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, mode = A[0], A[1]


def hull(pts):
    pts = sorted(set(pts))

    def half(seq):
        out = []
        for p in seq:
            while len(out) > 1 and (out[-1][0] - out[-2][0]) * (p[1] - out[-2][1]) - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0]) <= 0:
                out.pop()
            out.append(p)
        return out[:-1]

    return half(pts) + half(pts[::-1])


def diffs(p, count):
    n = len(p)

    def twice(q):
        return sum(q[k][0] * q[(k + 1) % len(q)][1] - q[k][1] * q[(k + 1) % len(q)][0] for k in range(len(q)))

    def side(a, b):
        return math.gcd(a[0] - b[0], a[1] - b[1])

    def inner(q):
        return (twice(q) - sum(side(q[k], q[(k + 1) % len(q)]) for k in range(len(q))) + 2) // 2

    out = []
    for _ in range(count):
        i = rng.randrange(n)
        j = (i + rng.randint(2, n - 2)) % n
        a = [p[(i + k) % n] for k in range((j - i) % n + 1)]
        b = [p[(j + k) % n] for k in range((i - j) % n + 1)]
        out.append(abs(inner(a) - inner(b)))
    return out


def emit(p, d):
    k = rng.randrange(len(p))
    p = p[k:] + p[:k]
    print(len(p), d)
    for x, y in p:
        print(x, y)


if mode == "small":
    size, kind = A[2], A[3]
    while True:
        if kind == "sym":
            half = [(rng.randint(0, size), rng.randint(0, size)) for _ in range(rng.randint(2, 6))]
            p = hull(half + [(size - a, size - b) for a, b in half])
        else:
            p = hull([(rng.randint(-size, size), rng.randint(-size, size)) for _ in range(rng.randint(3, 14))])
        if len(p) >= (3 if kind == "any" else 4):
            break
    if len(p) < 4:
        d = rng.randint(0, 3)
    elif kind == "zero":
        d = 0
    elif kind == "edge" or kind == "sym":
        d = max(0, rng.choice(diffs(p, 3)) - rng.choice([0, 0, 1]))
    elif kind == "huge":
        d = 10**15
    else:
        d = rng.randint(0, size)
    emit(p, d)
else:
    n, kind = A[2], A[3]
    if kind == "wide":
        big = 10**7
        if n == 3:
            p = [(-big, -big), (big, -big + 1), (-big + 3, big)]
        elif n == 4:
            p = [(-big, -big), (big, -big), (big, big), (-big, big)]
        else:
            p = [(-big, -big), (0, -big - 0), (big, -big + 7), (big - 3, big), (-big + 5, big - 11), (-big, 0)]
            p = hull(p)
        d = rng.choice(diffs(p, 2)) if n > 3 else 0
        emit(p, d)
    else:
        reach = 190
        dirs = [(a, b) for a in range(-reach, reach + 1) for b in range(0, reach + 1) if (b > 0 or a > 0) and math.gcd(a, b) == 1]
        m = n // 2 if kind in ("sym", "symeven") else min(len(dirs), int(n * 0.7) + 2)
        pick = sorted(rng.sample(dirs, m), key=lambda v: math.atan2(v[1], v[0]))
        p = []
        x = y = 0
        for a, b in pick + [(-a, -b) for a, b in pick]:
            p.append((x, y))
            x += a
            y += b
        if kind not in ("sym", "symeven"):
            keep = sorted(rng.sample(range(len(p)), n))
            p = [p[k] for k in keep]
        cx = (max(v[0] for v in p) + min(v[0] for v in p)) // 2
        cy = (max(v[1] for v in p) + min(v[1] for v in p)) // 2
        span = max(max(abs(v[0] - cx), abs(v[1] - cy)) for v in p)
        s = max(1, (10**7 - 1) // span) if kind in ("scaled", "sym") else 1
        p = [((v[0] - cx) * s, (v[1] - cy) * s) for v in p]
        if kind == "symeven":
            d = 0
        elif kind == "huge":
            d = 10**15
        else:
            d = max(diffs(p, 1)[0] // rng.choice([1, 2, 5]), 0)
        emit(p, d)
