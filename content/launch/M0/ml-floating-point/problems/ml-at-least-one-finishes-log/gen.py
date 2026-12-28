import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def draw(how):
    if how == "deep":
        return "%.4f" % rng.uniform(-9999, -760)
    if how == "low":
        return "%.6f" % rng.uniform(-700, -30)
    if how == "mid":
        return "%.9f" % rng.uniform(-6, -0.01)
    if how == "near":
        return "-%.6fe-%02d" % (rng.uniform(1, 9), rng.randint(3, 40))
    if how == "edge":
        return "-%.6fe-%d" % (rng.uniform(1, 9), rng.randint(200, 299))
    return how


for _ in range(t):
    m = n if kind.startswith("full") else rng.randint(1, n)
    if kind == "fulldeep":
        base = rng.uniform(-9000, -1000)
        logs = ["%.4f" % (base + rng.uniform(-3, 3)) for _ in range(m)]
    elif kind == "fulllow":
        logs = ["%.6f" % rng.uniform(-80, -30) for _ in range(m)]
    elif kind == "step":
        base = rng.uniform(-745, -590)
        logs = ["%.4f" % (base + rng.uniform(-2, 2)) for _ in range(m)]
    elif kind == "any":
        pool = rng.choice([["low"], ["mid"], ["near"], ["mid", "low"], ["mid", "near", "-inf"], ["low", "-inf"], ["edge"], ["mid", "near", "low"], ["mid", "0"]])
        logs = [draw(rng.choice(pool)) for _ in range(m)]
    else:
        logs = [draw(kind if rng.random() < 0.9 else "-inf") for _ in range(m)]
    out += [str(m), " ".join(logs)]
print("\n".join(out))
