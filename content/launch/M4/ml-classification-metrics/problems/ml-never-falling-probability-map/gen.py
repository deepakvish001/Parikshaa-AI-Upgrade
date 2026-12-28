import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "falling", "zigzag", "steps")
    k = n if big else rng.randint(1, n)
    top = 1000000 if big else rng.choice([2, 5, 12])
    if kind == "ties":
        top = 3
    if kind == "apart":
        top = 40
    wide = 1 if kind == "plain" else (1000 if big or kind == "heavy" else 4)
    x, y, w = [], [], []
    if kind == "steps":
        pairs = {}
        while len(pairs) < k // 3:
            a, b = sorted((rng.randint(1, wide), rng.randint(1, wide)))
            pairs[a / b] = (a, b)
        for i, share in enumerate(sorted(pairs)):
            a, b = pairs[share]
            x += [i * (top // k)] * 2
            y += [1, 0]
            w += [a, b]
        rest = k - len(x)
        for i in range(rest):
            x.append((k // 3 + i) * (top // k))
            y.append(1 if rng.random() < 1 - 0.5 * i / rest else 0)
            w.append(rng.randint(1, wide))
    for i in range(k if kind != "steps" else 0):
        if kind == "falling":
            v = i * (top // k)
            f = 1 if rng.random() < 1 - i / k else 0
        elif kind == "zigzag":
            v = i * (top // k)
            f = 1 if (i % 200) < 100 else 0
        else:
            v = rng.randint(0, top)
            f = 1 if rng.random() < 0.1 + 0.8 * v / top else 0
            if kind == "upside":
                f = 1 - f
        x.append(v)
        y.append(f)
        w.append(rng.randint(1, wide))
    if big:
        rows = list(zip(x, y, w))
        rng.shuffle(rows)
        x, y, w = map(list, zip(*rows))
    q = [rng.choice(x) if rng.random() < 0.4 else rng.randint(0, top + (0 if big else 2)) for _ in range(m)]
    out += ["%d %d" % (k, m)] + [" ".join(map(str, r)) for r in (x, y, w, q)]
print("\n".join(out))
