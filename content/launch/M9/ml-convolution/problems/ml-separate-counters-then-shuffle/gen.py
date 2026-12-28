import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
num = lambda v: ("%.2f" % v).rstrip("0").rstrip(".") if v else "0"
for _ in range(t):
    if kind in ("full", "many"):
        N, H, W, L, pad = (2, 20, 20, 6, 2) if kind == "full" else (1, 24, 23, 6, 1)
        chans = [48] * 7
        groups = [4, 4, 6, 4, 8, 4] if kind == "full" else [12, 16, 8, 24, 6, 16]
        shapes = [(5, 5)] * 6 if kind == "full" else [(3, 3)] * 6
    else:
        N, pad, L = rng.randint(1, 2), rng.randint(0, 1), rng.randint(1, 3)
        top = 12 if kind == "ways" else 6
        sizes = [c for c in range(2, top + 1)]
        while True:
            chans = [rng.choice(sizes) for _ in range(L + 1)]
            groups = []
            for a, b in zip(chans, chans[1:]):
                both = [g for g in range(1, min(a, b) + 1) if a % g == 0 and b % g == 0]
                groups.append(rng.choice(both[1:] or both) if kind != "one" else rng.choice([1, both[-1]]))
            if kind == "one" or max(groups) > 1:
                break
        H, W = rng.randint(1, 4), rng.randint(1, 4)
        shapes, h, v = [], H, W
        for _ in range(L):
            kh, kw = rng.randint(1, min(3, h + 2 * pad)), rng.randint(1, min(3, v + 2 * pad))
            if kind == "ways":
                kh, kw = 1, 1
            shapes.append((kh, kw))
            h, v = h + 2 * pad - kh + 1, v + 2 * pad - kw + 1
    big = kind in ("full", "many")
    out.append("%d %d %d %d %d %d" % (N, chans[0], H, W, L, pad))
    out.append(" ".join(str(rng.randint(-9, 9)) for _ in range(N * chans[0] * H * W)))
    for k in range(L):
        M, g, (kh, kw) = chans[k + 1], groups[k], shapes[k]
        out.append("%d %d %d %d" % (M, g, kh, kw))
        weights = []
        for _ in range(M * chans[k] // g):
            dead = not big and rng.random() < (0.5 if kind in ("zeros", "ways") else 0.1)
            weights += ["0" if dead else num(rng.randint(-50, 50) / 100 if big else rng.randint(-12, 12) / 4) for _ in range(kh * kw)]
        out.append(" ".join(weights))
        out.append(" ".join(num(rng.randint(-20, 20) / 4) for _ in range(M)))
print("\n".join(out))
