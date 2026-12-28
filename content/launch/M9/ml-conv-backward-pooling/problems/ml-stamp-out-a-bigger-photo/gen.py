import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "slow":
        C, B, H, W, kh, kw, sh, sw, ph, pw = 3, 2, 110, 120, 25, 23, 1, 1, 12, 11
    elif kind == "wide":
        C, B, H, W, kh, kw, sh, sw, ph, pw = 40, 3, 30, 33, 16, 20, 3, 3, 5, 9
    else:
        C, B, H, W = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, size), rng.randint(1, size)
        kh, kw = rng.randint(1, 5), rng.randint(1, 5)
        sh, sw = rng.randint(1, 4), rng.randint(1, 4)
        ph, pw = rng.randint(0, kh - 1), rng.randint(0, kw - 1)
        if kind == "leftover":
            sh, sw = rng.randint(2, 4), rng.randint(2, 4)
            kh, kw = rng.randint(3, 5), rng.randint(3, 5)
            ph, pw = rng.randint(1, kh - 1), rng.randint(1, kw - 1)
        if kind == "plain":
            ph = pw = 0
    while (H - 1) * sh - 2 * ph + kh + sh - 1 < 1:
        ph -= 1
    while (W - 1) * sw - 2 * pw + kw + sw - 1 < 1:
        pw -= 1
    HB = (H - 1) * sh - 2 * ph + kh + (sh - 1 if kind == "leftover" else rng.randint(0, sh - 1))
    WB = (W - 1) * sw - 2 * pw + kw + (sw - 1 if kind == "leftover" else rng.randint(0, sw - 1))
    if kind == "sizes" and rng.random() < 0.6:
        HB += rng.choice([-sh, -1, 0, 0, 1, sh])
        WB += rng.choice([-sw, -1, 0, 0, 1, sw])
    HB, WB = max(1, HB), max(1, WB)
    top = 99 if size > 9 else 9
    out += ["%d %d %d %d %d %d" % (C, B, H, W, kh, kw), "%d %d %d %d %d %d" % (sh, sw, ph, pw, HB, WB)]
    out += [" ".join(str(rng.randint(-top, top)) for _ in range(W)) for _ in range(C * H)]
    out += [" ".join(str(rng.randint(-top, top)) for _ in range(kw)) for _ in range(C * B * kh)]
print("\n".join(out))
