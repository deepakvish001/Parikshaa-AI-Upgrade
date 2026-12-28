import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, cells, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    k = rng.choice(["plain", "rows", "zeros", "neg", "spike"]) if kind in ("mix", "full") else kind
    if kind == "full":
        c = rng.choice([64, 100, 250, 997])
        r = max(1, cells // c)
    else:
        r = rng.randint(1, max(1, int(cells ** 0.5)))
        c = rng.randint(1, max(1, cells // r))
    b = rng.randint(2, 8)
    g = rng.choice([1, 2, 3, 4, 7, 16, 32, c, c + 5]) if kind == "full" else rng.randint(1, min(c + 2, 40))
    out.append("%d %d %d %d" % (r, c, b, g))
    for a in range(r):
        top = rng.choice([300, 4000, 90000]) if k in ("rows", "zeros") else 50000
        row = [rng.randint(-top, top) for _ in range(c)]
        if k == "neg":
            row = [-abs(v) for v in row]
        if k == "zeros":
            if rng.random() < 0.3:
                row = [0] * c
            else:
                s = rng.randrange(0, c, g)
                row[s:s + g] = [0] * len(row[s:s + g])
        if k == "spike":
            row = [v // 25 for v in row]
            if rng.random() < 0.5:
                row[rng.randrange(c)] = rng.choice([-1, 1]) * rng.randint(60000, 99999)
        out.append(" ".join("%.3f" % (v / 1000) for v in row))
print("\n".join(out))
