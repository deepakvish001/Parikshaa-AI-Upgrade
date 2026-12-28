import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, top, again, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def curve(x, size, again):
    x = sorted(x)
    n = len(x)
    low = [i / n for i in range(n + 1)]
    out = []
    for b in range(1, size + 1):
        out.append(sum(x[i] * (low[i + 1] - low[i]) for i in range(n)))
        if b < size:
            low = [v * (i / n if again else max(i - b, 0) / (n - b)) for i, v in enumerate(low)]
    return out


def clip(v):
    return round(min(100.0, max(0.0, v)), 2)


out = [str(t)]
for _ in range(t):
    back = again if again < 2 else rng.randint(0, 1)
    for _ in range(50):
        big = kind in ("full", "cross")
        p = n if big else rng.randint(1, n)
        q = n if big else rng.randint(1, n)
        size = top if big else rng.randint(1, top)
        if not back:
            size = min(size, p, q)
        if kind == "tiny":
            a = [rng.randint(0, 3) for _ in range(p)]
            c = [rng.randint(0, 3) for _ in range(q)]
        elif kind == "same":
            a = [clip(rng.gauss(70, 9)) for _ in range(p)]
            c = a[:]
            rng.shuffle(c)
            size = min(size, p)
        elif kind == "cross":
            a = [clip(rng.gauss(50, 3) if rng.random() < 0.5 else rng.gauss(80, 0.5)) for _ in range(p)]
            c = [clip(rng.gauss(70, 0.5)) for _ in range(q)]
            for k in range(max(1, q // 30)):
                c[k] = clip(rng.uniform(88, 92))
            rng.shuffle(c)
        else:
            a = [clip(rng.gauss(66, 12)) for _ in range(p)]
            c = [clip(rng.gauss(72, 5)) for _ in range(q)]
        if n > 300:
            break
        gaps = [u - v for u, v in zip(curve(a, size, back), curve(c, size, back))]
        if all(abs(abs(g) - 0.000001) > 0.0000001 for g in gaps):
            break
    out.append("%d %d %d %d %d" % (len(a), len(c), back, size, rng.randint(1, size)))
    out.append(" ".join("%.2f" % v for v in a))
    out.append(" ".join("%.2f" % v for v in c))
print("\n".join(out))
