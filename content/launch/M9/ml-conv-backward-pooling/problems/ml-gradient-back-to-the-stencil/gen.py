import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "wide":
        N, C, H, W, O, kh, kw, s, p = 2, 4, 55, 65, 11, 13, 13, 1, 6
    elif kind == "deep":
        N, C, H, W, O, kh, kw, s, p = 4, 10, 22, 31, 12, 7, 9, 1, 3
    else:
        while True:
            N, C, O = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
            H, W = rng.randint(1, size), rng.randint(1, size)
            kh, kw, s, p = rng.randint(1, 4), rng.randint(1, 4), rng.randint(1, 3), rng.randint(0, 2)
            if kind == "bare":
                p = 0
            if kind == "rest":
                s = rng.randint(2, 4)
            if kind == "border":
                p = rng.randint(2, 4)
            if kh > H + 2 * p or kw > W + 2 * p:
                continue
            if kind == "rest" and size > 2 and (H + 2 * p - kh) % s == 0 and (W + 2 * p - kw) % s == 0:
                continue
            break
    ho, wo = (H + 2 * p - kh) // s + 1, (W + 2 * p - kw) // s + 1
    out += ["%d %d %d %d" % (N, C, H, W), "%d %d %d %d %d" % (O, kh, kw, s, p)]
    for lines, wide in ((N * C * H, W), (O * C * kh, kw), (N * O * ho, wo)):
        out += [" ".join(str(rng.randint(-20, 99)) for _ in range(wide)) for _ in range(lines)]
print("\n".join(out))
