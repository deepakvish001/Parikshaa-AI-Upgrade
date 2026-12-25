import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, k, n, kind, C = A
river = []
if kind in ("jetty", "jettyneg"):
    step = rng.choice([49, 98, 107, 161]) if k < 100 else 49
    unit = 2
    x = -10**6 if k > 100 else rng.randint(-1000, 1000)
    y = rng.randint(-50, 50)
    for i in range(k):
        river.append((x, y))
        rise = rng.randint(1, 3) if kind == "jetty" else -rng.randint(1, 3)
        if k > 100:
            rise = rng.choice([-3, -2, -1, 1, 2, 3])
        x += step * unit
        y += rise * unit
else:
    xs = sorted(rng.sample(range(-C, C + 1), k))
    if kind == "wide":
        xs[0], xs[-1] = -C, C
    if kind == "zigzag":
        ys = [C - rng.randint(0, 2) if i % 2 else -C + rng.randint(0, 2) for i in range(k)]
    elif kind == "flat":
        ys = [0] * k
    elif kind == "line":
        g = rng.randint(1, 3)
        xs = [-C + i * g for i in range(k)]
        ys = [-C + i * g for i in range(k)]
    elif kind == "bend":
        half = k // 2
        ys = [min(C, i) if i < half else min(C, k - i) for i in range(k)]
        ys[0] = ys[-1] = -C
    else:
        ys = [rng.randint(-C, C) for _ in range(k)]
    river = list(zip(xs, ys))
XS = [p[0] for p in river]
import bisect


def clip(v):
    return max(-10**6, min(10**6, v))


def point():
    i = rng.randrange(k - 1)
    (ax, ay), (bx, by) = river[i], river[i + 1]
    if kind in ("jetty", "jettyneg"):
        g = 2
        t = rng.randint(0, g)
        x = ax + (bx - ax) // g * t
        y = ay + (by - ay) // g * t
        return x, clip(y + rng.choice([0, 0, 0, 0, 1, -1]))
    mode = rng.randrange(6)
    if mode == 0:
        x = rng.choice(XS)
    else:
        x = rng.randint(ax, bx)
    j = min(max(bisect.bisect_right(XS, x) - 1, 0), k - 2)
    (ax, ay), (bx, by) = river[j], river[j + 1]
    h = ay + (by - ay) * (x - ax) // (bx - ax)
    if mode <= 3 or kind == "line":
        return x, clip(h + rng.choice([-2, -1, 0, 0, 1, 2]))
    return x, rng.randint(-C, C)


print(k)
for x, y in river:
    print(x, y)
print(n)
for _ in range(n):
    a = point()
    b = point()
    print(a[0], a[1], b[0], b[1])
