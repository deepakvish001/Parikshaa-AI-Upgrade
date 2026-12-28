import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, copies, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def write(v):
    return "nan" if v is None else "%g" % (v / 100)


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide")
    m = n if full else rng.randint(1, n)
    w = c if full else rng.randint(1, c)
    most = rng.choice([0, 10, 20, 25, 40, 50, 100]) if not full else 20
    lows, highs, cols = [], [], []
    for j in range(w):
        base = rng.choice([0, 23000, -500, 5000])
        wide = rng.choice([1, 2, 3]) if not full else rng.choice([3, 900, 20000])
        holes = rng.choice([0, 0, 0.1, 0.25, 0.5]) if not full else rng.choice([0, 0.05, 0.3])
        style = rng.choice(["mix", "mix", "mix", "same", "empty"]) if not full or j > 3 else "mix"
        col = [base + rng.randint(-wide, wide) * (100 if kind != "cents" else 1) if not full else base + rng.randint(-wide, wide) for _ in range(m)]
        if style == "same":
            col = [base] * m
        col = [None if style == "empty" or rng.random() < holes else v for v in col]
        a, b = sorted((base - rng.randint(0, wide) * (100 if not full else 1), base + rng.randint(0, wide) * (100 if not full else 1)))
        lows.append(a)
        highs.append(b)
        cols.append(col)
    rows = [[cols[j][i] for j in range(w)] for i in range(m)]
    if kind == "twice":
        rows = [list(rng.choice(rows[:max(1, i)])) if rng.random() < 0.5 else r for i, r in enumerate(rows)]
    out.append("%d %d %d %d" % (m, w, copies if full else rng.randint(1, copies), most))
    out += [" ".join(map(write, lows)), " ".join(map(write, highs))]
    out += [" ".join(map(write, r)) for r in rows]
print("\n".join(out))
