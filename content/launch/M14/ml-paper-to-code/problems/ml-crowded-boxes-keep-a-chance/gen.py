import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
out = [str(t)]
for case in range(t):
    kernel = A[3] if len(A) > 3 else ["linear", "gauss"][case % 2]
    cut = rng.randint(3, 7)
    if kind == "full":
        n, P, objects, classes = 1500, 580, A[4], A[5]
    elif kind == "crowd":
        n, P, objects, classes = rng.randint(15, 40), rng.randint(40, 90), rng.randint(3, 6), rng.randint(1, 3)
    else:
        n, P, objects, classes = rng.randint(1, 9), rng.randint(3, 14), rng.randint(1, 2), rng.randint(1, 2)
    thing = []
    for _ in range(objects):
        w = rng.randint(max(1, P // 8), max(1, P // 3))
        thing.append((rng.randrange(classes), rng.randint(0, P - w), w))
    out.append("%d %d %d %s %s %s %d" % (n, P, cut, kernel, rng.choice([0.2, 0.5, 1, 2]), rng.choice([0.001, 0.0503, 0.1507]), rng.choice([3, 10, 200])))
    old = []
    for _ in range(n):
        if old and kind != "full" and rng.random() < 0.3:
            # a copy: the same mask, sometimes the same line again
            c, p, d = rng.choice(old)
            if rng.random() < 0.7:
                p = "%.5f" % rng.uniform(0.1, 1)
            if rng.random() < 0.3:
                c = rng.randrange(classes)
        else:
            c, a, w = rng.choice(thing)
            j = max(1, w // 5)
            a, b = max(0, a + rng.randint(-j, j)), min(P, a + w + rng.randint(-j, j))
            low, high = "0123456789"[:cut], "0123456789"[cut:]
            if kind != "full" and rng.random() < 0.08:
                a = b
            b = max(a, b)
            d = "".join(rng.choices(low, k=a) + rng.choices(high, k=b - a) + rng.choices(low, k=P - b))
            if rng.random() < 0.3 and a < b:
                x = rng.randrange(a, b)
                d = d[:x] + low[0] + d[x + 1:]
            p = "%.5f" % rng.uniform(0.1, 1)
        old.append((c, p, d))
        out.append("%d %s %s" % (c, p, d))
print("\n".join(out))
