import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
out = [str(t)]


def box(x, y, w, h):
    x, y = max(0, x), max(0, y)
    return [x, y, x + max(1, w) - 1, y + max(1, h) - 1]


for case in range(t):
    method = ["linear", "gauss", "hard"][case % 3]
    if kind == "full":
        images, C, q, method = 20, 4, 10, A[3]
    elif kind == "crowd":
        images, C, q = rng.randint(1, 3), rng.randint(1, 2), 3
    else:
        images, C, q = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
    value = rng.choice([0.3, 0.4, 0.5]) if method != "gauss" else rng.choice([0.2, 0.5, 0.8])
    floor = 0.001 if kind == "full" else rng.choice([0.001, 0.05, 0.3])
    taus = sorted(rng.sample([0.3, 0.4, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.9], q))
    out += ["%d %d %s %s %s %d" % (images, C, method, value, floor, q), " ".join(map(str, taus))]
    for im in range(images):
        if kind == "small" or kind == "tie":
            n, g, side, wide = rng.randint(1, 6), rng.randint(0 if im else 1, 3), 5, 8
        elif kind == "crowd":
            n, g, side, wide = rng.randint(10, 25), rng.randint(4, 8), 30, 60
        else:
            n, g, side, wide = 120, 40, 120, 700
        truth = []
        for _ in range(g):
            if truth and rng.random() < 0.6:
                c, a = rng.choice(truth)
                w, h = a[2] - a[0] + 1, a[3] - a[1] + 1
                a = box(a[0] + rng.randint(w // 5, w // 2), a[1] + rng.randint(0, h // 6), w, h)
            else:
                c, a = rng.randrange(C), box(rng.randint(0, wide), rng.randint(0, wide), rng.randint(side // 2, side), rng.randint(side // 2, side))
            truth.append((c, a))
        out.append("%d %d" % (n, g))
        for _ in range(n):
            if truth and rng.random() < 0.8:
                c, a = rng.choice(truth)
                w, h = a[2] - a[0] + 1, a[3] - a[1] + 1
                j = max(1, side // 8)
                a = box(a[0] + rng.randint(-j, j), a[1] + rng.randint(-j, j), w + rng.randint(-j, j), h + rng.randint(-j, j))
                top = 0.4
            else:
                c, a, top = -1, box(rng.randint(0, wide), rng.randint(0, wide), rng.randint(1, side), rng.randint(1, side)), 0.0
            s = [min(1.0, (top if k == c else 0) + rng.random() * 0.6) for k in range(C)]
            s = ["%.1f" % v for v in s] if kind == "tie" else ["%.5f" % v for v in s]
            out.append(" ".join(map(str, a)) + " " + " ".join(s))
        for c, a in truth:
            out.append(" ".join(map(str, [c] + a)))
print("\n".join(out))
