import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    c = 3 if kind == "full" else rng.choice([1, 3])
    if kind == "full":
        h, w = size, 20000 // size
    else:
        h, w = rng.randint(1, size), rng.randint(1, size)
    s = 8 if kind in ("full", "long") else rng.randint(0, 5)
    steps, left_pad, H, W = [], 10, h, w
    for i in range(s):
        if kind == "turns":
            what = rng.choice(["turn", "turn", "mirror"])
        elif kind == "crops":
            what = rng.choice(["crop", "turn", "crop", "pad"])
        else:
            what = rng.choice(["crop", "mirror", "turn", "pad"])
        if what == "crop":
            if kind in ("full", "long"):
                bh, bw = max(1, H - rng.randint(0, 3)), max(1, W - rng.randint(0, 3))
            else:
                bh, bw = rng.randint(1, H), rng.randint(1, W)
            steps.append("crop %d %d %d %d" % (rng.randint(0, H - bh), rng.randint(0, W - bw), bh, bw))
            H, W = bh, bw
        elif what == "mirror":
            steps.append("mirror")
        elif what == "turn":
            k = rng.randint(-9, 9) if rng.random() < 0.5 else rng.choice([1, 2, 3, -1])
            steps.append("turn %d" % k)
            if k % 2:
                H, W = W, H
        else:
            p = rng.randint(0, min(left_pad, 2 if kind != "full" else 5))
            left_pad -= p
            steps.append("pad %d %d" % (p, rng.choice([0, 255, rng.randint(0, 255)])))
            H, W = H + 2 * p, W + 2 * p
    out.append("%d %d %d %d" % (h, w, c, s))
    for _ in range(h):
        out.append(" ".join(str(rng.randint(0, 255)) for _ in range(w * c)))
    out += steps
print("\n".join(out))
