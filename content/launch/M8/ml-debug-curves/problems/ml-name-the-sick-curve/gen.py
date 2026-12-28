import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, r, n, kind = A[0], A[1], A[2], A[3], A[4]


def shown(v):
    return v if isinstance(v, str) else "%.8f" % (max(0, int(v)) / 64)


out = [str(t)]
for _ in range(t):
    rows = r if kind == "full" else rng.randint(1, r)
    cols = n if kind == "full" else rng.randint(2, n)
    limit = rng.choice([5, 20, 100, 1000])
    jump = rng.choice([9, 12, 16, 24, 40]) / 8
    share = rng.randint(1, 7) / 8
    out.append("%d %d %d %.3f %.3f" % (rows, cols, limit, jump, share))
    for _ in range(rows):
        style = rng.choice(["fall", "level", "wild", "few"])
        if kind == "few":
            style = "few"
        v = rng.randint(64, 256)
        run = []
        for j in range(cols):
            if style == "few":
                v = rng.choice([32, 64, 96, 128])
            elif style == "fall":
                v = max(1, int(v * rng.uniform(0.8, 1.05)))
            elif style == "level":
                v = max(1, v + rng.randint(-2, 2))
            else:
                v = max(1, int(v * rng.uniform(0.4, 1.7)))
                v = min(v, 6400000)
            run.append(v)
        odd = {"nan": 0.8, "clean": 0.0}.get(kind, 0.4)
        if rng.random() < odd:
            at = rng.choice([0, cols - 1, rng.randrange(cols), rng.randrange(cols)])
            what = rng.choice(["nan", "nan", "nan", "inf", "up", "edge"])
            if kind == "nan":
                what = "nan"
            if what == "up":
                run[at] = limit * 64 + 1
            elif what == "edge":
                run[at] = limit * 64
            else:
                run[at] = what
                if rng.random() < 0.5:
                    for j in range(at + 1, cols):
                        run[j] = "nan"
                elif rng.random() < 0.4:
                    run[rng.randrange(cols)] = "inf"
        out.append(" ".join(shown(v) for v in run))
print("\n".join(out))
