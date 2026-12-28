import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, bands, rows, L, kind = A
P = 2147483647
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "twins", "wide")
    m = n if full else rng.randint(1, n)
    k = bands if full else rng.randint(1, bands)
    r = rows if full else rng.randint(1, rows)
    H = k * r
    top = P - 1 if full or kind == "big" else 12
    if kind == "wide":
        top = 99999
    a = [rng.randint(1, P - 1) for _ in range(H)]
    b = [rng.randint(0, P - 1) for _ in range(H)]
    if kind == "shift":
        a = [1] * H
        b = [rng.randint(0, 3) for _ in range(H)]
    out += ["%d %d %d" % (m, k, r), " ".join(map(str, a)), " ".join(map(str, b))]
    base = []
    for i in range(m):
        size = L if full else rng.randint(1, L)
        if kind == "big":
            size = max(size, L // 2)
        page = [rng.randint(0, top) for _ in range(size)]
        if base and rng.random() < (0.97 if kind == "twins" else 0.7):
            old = rng.choice(base)
            keep = 0.98 if kind == "twins" else rng.choice([0.4, 0.7, 0.9, 1.0])
            page = [x if rng.random() < keep else rng.randint(0, top) for x in old]
            if not full and rng.random() < 0.4:
                page.append(rng.choice(page))
            rng.shuffle(page)
        if kind != "twins" or not base:
            base.append(page)
        out.append(" ".join(map(str, [len(page)] + page)))
print("\n".join(out))
