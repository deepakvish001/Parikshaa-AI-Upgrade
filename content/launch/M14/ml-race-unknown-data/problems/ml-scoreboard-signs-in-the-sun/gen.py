import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math


def make_case(seed, kind, k, per, q):
    r = random.Random(seed)
    side, g = 14, 6
    shapes = []
    while len(shapes) < k:
        ink = r.sample(range(g * g), 16)
        s = [1 if i in ink else 0 for i in range(g * g)]
        if any(s[:g]) and any(s[-g:]) and any(s[::g]) and any(s[g - 1::g]):
            if all(sum(a != b for a, b in zip(s, o)) >= 12 for o in shapes):
                shapes.append(s)

    def photo(c):
        top, left = r.randint(0, side - g), r.randint(0, side - g)
        glow = r.uniform(30, 100)
        dark = r.uniform(300, 600)
        grain = glow * (0.05 if kind == 0 else 0.32)
        tilt = 0.0 if kind == 0 else glow * (r.uniform(1.5, 2.5) if kind == 2 else r.uniform(0.6, 1.5))
        way = r.uniform(0, 2 * math.pi)
        a, b = math.cos(way) * tilt / 7, math.sin(way) * tilt / 7
        out = []
        for i in range(side):
            for j in range(side):
                v = dark + a * (i - 6.5) + b * (j - 6.5) + r.gauss(0, grain)
                if top <= i < top + g and left <= j < left + g and shapes[c][(i - top) * g + j - left]:
                    v += glow
                out.append(min(999, max(0, int(round(v)))))
        return out

    seen = [c for c in range(k) for _ in range(per)]
    r.shuffle(seen)
    hidden = [r.randrange(k) for _ in range(q)]
    rows = [[c] + photo(c) for c in seen] + [photo(c) for c in hidden]
    return [" ".join(map(str, x)) for x in rows], hidden


seed, t, k, p, q, kind = A
print(t)
for _ in range(t):
    s = rng.randint(1, 2) if kind == 9 else kind
    ticket = (rng.randint(1, 10 ** 9), s, k, p, q)
    print(*ticket)
    print("\n".join(make_case(*ticket)[0]))
