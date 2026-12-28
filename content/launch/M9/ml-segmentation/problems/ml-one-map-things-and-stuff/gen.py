import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, side, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N = rng.randint(30, 40) if t > 1 else 50
        H = side
        W = 490000 // t // N // H
        things = 45
    else:
        H, W = rng.randint(1, side), rng.randint(2, side + 3)
        N, things = rng.randint(1, 5), rng.randint(0, 4)
    T = rng.randint(1, 3)
    K = T + rng.randint(1, 3)
    if kind == "full":
        T, K = 8, 20
    kinds = [T + (r * (K - T)) // H for r in range(H)]
    truth = [[(kinds[r], 0) for c in range(W)] for r in range(H)]
    boxes = []
    for j in range(things):
        h, w = rng.randint(1, max(1, H // 3 + 1)), rng.randint(1, max(1, W // 3 + 1))
        a, b = rng.randint(0, H - h), rng.randint(0, W - w)
        k = rng.randrange(T)
        boxes.append((a, b, h, w, k))
        for r in range(a, a + h):
            for c in range(b, b + w):
                truth[r][c] = (k, j + 1)
    if rng.random() < (0.9 if kind == "void" else 0.4):
        h, w = rng.randint(1, H), rng.randint(1, max(1, W // 2))
        a, b = rng.randint(0, H - h), rng.randint(0, W - w)
        for r in range(a, a + h):
            for c in range(b, b + w):
                truth[r][c] = None
    if all(x is None for row in truth for x in row):
        truth[0][0] = (T, 0)
    names = sorted({x for row in truth for x in row if x is not None})
    rng.shuffle(names)
    names = names[:200]
    number = {x: i + 1 for i, x in enumerate(names)}
    stuff = [[rng.randrange(K) if rng.random() < 0.1 else kinds[r] for c in range(W)] for r in range(H)]
    masks, classes, scores = [], [], []
    for i in range(N):
        if boxes and rng.random() < 0.8:
            a, b, h, w, k = rng.choice(boxes)
            if rng.random() < 0.5:
                a, b = min(H - 1, a + rng.randint(0, 1)), min(W - 1, b + rng.randint(0, 1))
        else:
            a, b, h, w, k = rng.randrange(H), rng.randrange(W), rng.randint(1, max(1, H // 2)), rng.randint(1, max(1, W // 2)), rng.randrange(T)
        if rng.random() < 0.1:
            k = rng.randrange(T)
        masks += ["".join("1" if a <= r < a + h and b <= c < b + w else "0" for c in range(W)) for r in range(H)]
        classes.append(k)
        scores.append(rng.choice([0.5, 0.7, 0.9]) if kind == "tie" else round(rng.random(), 4))
    keep = rng.choice([0, 20, 50, 50, 75, 100])
    area_min = rng.randint(1, max(1, H * W // 3)) if kind != "full" else rng.randint(1, 400)
    out.append("%d %d %d %d %d %d %d %d" % (H, W, N, len(names), K, T, keep, area_min))
    out += [" ".join("%g" % s for s in scores), " ".join(map(str, classes))] + masks
    out += [" ".join(map(str, row)) for row in stuff]
    out.append(" ".join(str(x[0]) for x in names))
    out += [" ".join(str(number.get(x, 0)) for x in row) for row in truth]
print("\n".join(out))
