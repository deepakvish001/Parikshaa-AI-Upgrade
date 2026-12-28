import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def mul(p, q):
    r = [0] * (len(p) + len(q) - 1)
    for i, x in enumerate(p):
        for j, y in enumerate(q):
            r[i + j] += x * y
    return r


for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    a = rng.randint(-100, 80)
    b = min(100, a + rng.randint(5, 60))
    shape = "flat" if kind == "flat" else rng.choice(["bowl", "hump", "two", "slope", "flat"] if kind != "full" else ["two"])
    s = rng.randint(1, 9)
    d = rng.choice([0, 0, rng.randint(1, 50)])
    r1, r2 = rng.randint(-10, 10), rng.randint(-10, 10)
    if shape == "flat":
        c = [rng.randint(1, 90)]
    elif shape == "bowl":
        c = [s * z for z in mul([-r1, 1], [-r1, 1])]
    elif shape == "hump":
        c = [z / 100 * s for z in mul([-a, 10], [b, -10])]
    elif shape == "two":
        c = [z * 0.5 for z in mul(mul([-r1, 1], [-r1, 1]), mul([-r2, 1], [-r2, 1]))]
    else:
        c = [-a * s / 10, s]
    if shape != "flat":
        c[0] += d
    c = [round(z, 2) for z in c]
    a, b = a / 10, b / 10
    w = lambda x: sum(z * x ** i for i, z in enumerate(c))
    top = max(w(a + (b - a) * i / 400) for i in range(401)) + 0.01
    much = rng.choice([1.0, 1.0, 1.3, 2.0, 6.0])
    if kind == "low" or (kind == "mix" and rng.random() < 0.15):
        much = rng.choice([0.5, 0.9, 0.97])
    if kind == "high":
        much = 60.0
    lid = min(1000000.0, round(top * much + 0.01, 2))
    u, v = [], []
    while len(u) < m:
        p, q = rng.randrange(100000) / 100000, rng.randrange(100000) / 100000
        x = w(a + (b - a) * p)
        if x > -1e-9 and abs(x - lid) > 1e-5 and abs(x - lid * q) > 1e-5:
            u.append(p)
            v.append(q)
    out += ["%d %d %.1f %.1f %.2f" % (m, len(c), a, b, lid), " ".join("%.2f" % z for z in c), " ".join("%.5f" % z for z in u), " ".join("%.5f" % z for z in v)]
print("\n".join(out))
