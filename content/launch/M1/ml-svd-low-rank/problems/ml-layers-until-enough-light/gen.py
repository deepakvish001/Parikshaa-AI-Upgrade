import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "equalbig")
    p = m if fixed else rng.randint(1, m)
    c = n if fixed else rng.randint(1, n)
    w = q if fixed else rng.randint(1, q)
    s = min(p, c)
    wishes = []
    if kind in ("equal", "equalbig"):
        # one number in each row and column at most, so the lights are known whole numbers
        s = rng.randint(1, s) if not fixed else s
        size = [rng.randint(1, 9 if not fixed else 60) for _ in range(s)]
        rows = [[0] * c for _ in range(p)]
        for v, i, j in zip(size, rng.sample(range(p), s), rng.sample(range(c), s)):
            rows[i][j] = rng.choice([-1, 1]) * v
        size.sort(reverse=True)
        total = sum(v * v for v in size)
        for _ in range(w):
            k = rng.randint(0, s)
            wishes.append("%.13f" % (sum(v * v for v in size[:k]) / total))
    else:
        top = 1000 if fixed else rng.choice([2, 5, 90])
        fade = [rng.choice([1, 1, 0.3]) for _ in range(c)]
        r = max(1, s - 1)
        if kind == "poor":
            L = [[rng.randint(-3, 3) for _ in range(r)] for _ in range(p)]
            R = [[rng.randint(-5, 5) for _ in range(c)] for _ in range(r)]
            rows = [[sum(a * R[h][j] for h, a in enumerate(u)) for j in range(c)] for u in L]
        else:
            rows = [[int(rng.randint(-top, top) * fade[j]) for j in range(c)] for _ in range(p)]
        if kind == "zero" and rng.random() < 0.5:
            rows = [[0] * c for _ in range(p)]
        wishes = [rng.choice(["0", "1", "%.4f" % rng.random(), "%.4f" % (1 - 0.2 * rng.random())]) for _ in range(w)]
    out.append("%d %d %d" % (p, c, w))
    out += [" ".join(map(str, r)) for r in rows]
    out.append(" ".join(wishes))
print("\n".join(out))
