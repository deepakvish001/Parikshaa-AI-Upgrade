import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]


def sound(cols):
    """Every column keeps at least 3e-8 of its length."""
    kept = []
    for c in cols:
        size = sum(v * v for v in c) ** 0.5
        rest = list(c)
        for _ in range(3):
            for q in kept:
                f = sum(x * y for x, y in zip(rest, q))
                rest = [x - f * y for x, y in zip(rest, q)]
        left = sum(v * v for v in rest) ** 0.5
        if left <= 3e-8 * size:
            return False
        kept.append([v / left for v in rest])
    return True


out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    how = kind[4:] if full else kind
    if how == "mix":
        how = rng.choice(["mild", "lean", "canal", "powers"])
    w = n if full else rng.randint(1, n)
    h = m if full else rng.randint(w, m)
    while True:
        if how == "powers":
            w = min(w, 11)
            grid = sorted(rng.sample(range(1, 1000), h)) if h < 900 else [1000 * (i + 1) / (h + 1) for i in range(h)]
            rows = [["%.12f" % ((x / 1000) ** j) for j in range(w)] for x in grid]
        elif how == "mild":
            rows = [[str(rng.randint(-20, 20)) for _ in range(w)] for _ in range(h)]
        else:
            near = rng.choice([1e-5, 1e-6]) if how == "canal" else rng.choice([1e-3, 1e-4])
            base = [rng.uniform(-5, 5) for _ in range(h)]
            rows = [["%.12f" % (b + near * rng.uniform(-5, 5)) for _ in range(w)] for b in base]
        if full or sound([[float(r[j]) for r in rows] for j in range(w)]):
            break
    out.append("%d %d" % (h, w))
    out += [" ".join(r) for r in rows]
print("\n".join(out))
