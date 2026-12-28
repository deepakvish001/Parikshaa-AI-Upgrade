import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, H, W, D, d, kind = A
out = [str(t)]
for _ in range(t):
    if kind == "full":
        h, w, a, e, mh, mw = H, W, D, d, 8, 8
        sh, sw = rng.randint(1, 7), rng.randint(1, 7)
    else:
        mh, mw = rng.randint(1, 4), rng.randint(1, 4)
        if kind == "one":
            mh, mw = rng.choice([(1, rng.randint(2, 4)), (rng.randint(2, 4), 1)])
        h, w = mh * rng.randint(1, max(1, H // mh)), mw * rng.randint(1, max(1, W // mw))
        a, e = rng.randint(1, D), rng.randint(1, d)
        sh, sw = rng.randint(0, mh - 1), rng.randint(0, mw - 1)
        if kind == "still":
            sh = sw = 0
        if kind == "last":
            sh, sw = mh - 1, mw - 1
    big = 1 if kind != "hot" else 12
    out += ["%d %d %d %d" % (h, w, a, e), "%d %d %d %d" % (mh, mw, sh, sw)]
    for rows, cols, f in ((h * w, a, big), (a, e, big), (a, e, big), (a, e, 1), (2 * mh - 1, 2 * mw - 1, 1.5)):
        for _ in range(rows):
            out.append(" ".join("%.2f" % max(-50, min(50, rng.gauss(0, 1) * f)) for _ in range(cols)))
print("\n".join(out))
