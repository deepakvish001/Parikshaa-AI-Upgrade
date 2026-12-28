import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "wide":
        C, H, W, kh, kw, sh, sw, ph, pw = 1, 130, 190, 40, 39, 1, 1, 19, 19
    elif kind == "deep":
        C, H, W, kh, kw, sh, sw, ph, pw = 4, 90, 60, 31, 21, 1, 2, 15, 10
    else:
        C, H, W = rng.randint(1, 3), rng.randint(1, size), rng.randint(1, size)
        while True:
            kh, kw = rng.randint(1, 6), rng.randint(1, 6)
            ph, pw = (0, 0) if kind == "bare" else (rng.randint(0, kh - 1), rng.randint(0, kw - 1))
            if kind == "corner":
                ph, pw = kh - 1, kw - 1
            if kh <= H + 2 * ph and kw <= W + 2 * pw:
                break
        sh, sw = rng.randint(1, 4), rng.randint(1, 4)
        if kind == "corner":
            sh = sw = rng.randint(1, 2)
    ho, wo = (H + 2 * ph - kh) // sh + 1, (W + 2 * pw - kw) // sw + 1
    out += ["%d %d %d" % (C, H, W), "%d %d %d %d %d %d" % (kh, kw, sh, sw, ph, pw)]
    top = 999 if size > 9 else 50
    out += [" ".join(str(rng.randint(-top // 2, top)) for _ in range(W)) for _ in range(C * H)]
    out += [" ".join(str(rng.randint(-top, top)) for _ in range(wo)) for _ in range(C * ho)]
print("\n".join(out))
