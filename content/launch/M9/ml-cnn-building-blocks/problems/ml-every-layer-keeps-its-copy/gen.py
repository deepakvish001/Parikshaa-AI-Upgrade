import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]


def draw(C, H, W, sizes, top, dense):
    while True:
        m, back, have, kernels = 9, 9, C, []
        for G, k in sizes:
            K = [[[rng.choice((-1, 1)) * rng.randint(1, top) if rng.random() < dense else 0 for _ in range(k * k)] for _ in range(have)] for _ in range(G)]
            m *= max(1, max(sum(abs(v) for part in o for v in part) for o in K))
            back *= 1 + max(sum(abs(v) for o in K for v in o[c]) for c in range(have))
            kernels.append((k, K))
            have += G
        if m * back * H * W < 10 ** 15:
            return have, kernels
        dense *= 0.75


out = [str(t)]
for _ in range(t):
    top, dense = 2, 0.9
    if kind == "full":
        C, H, W, sizes = 16, 20, 23, [(12, 3)] * 5
        dense = 0.1
    elif kind == "wide":
        C, H, W, sizes = 32, 13, 17, [(32, 1), (8, 5), (32, 3)]
        dense = 0.1
    elif kind == "tower":
        C, H, W, sizes = 1, 2, 3, [(1, 1)] * 24
        top = 1
    else:
        C, H, W = rng.randint(1, 3), rng.randint(1, 4), rng.randint(1, 4)
        sizes = [(rng.randint(1, 3), rng.choice((1, 1, 3))) for _ in range(rng.randint(1, 4))]
        if kind == "deep":
            C, sizes = 1, [(1, rng.choice((1, 3))) for _ in range(rng.randint(5, 8))]
            H, W = rng.randint(1, 2), rng.randint(1, 3)
        if kind == "five":
            sizes = [(rng.randint(1, 2), 5) for _ in range(rng.randint(1, 2))]
        if kind == "line":
            H = 1
    have, kernels = draw(C, H, W, sizes, top, dense)
    out += ["%d %d %d %d" % (C, H, W, len(sizes)), " ".join("%d %d" % s for s in sizes)]
    for _ in range(C * H):
        out.append(" ".join(str(rng.randint(-3 if kind == "deep" else -9, 9)) for _ in range(W)))
    for k, K in kernels:
        for o in K:
            for part in o:
                for a in range(k):
                    out.append(" ".join(map(str, part[a * k:a * k + k])))
    for _ in range(have * H):
        out.append(" ".join(str(rng.randint(-9, 9)) for _ in range(W)))
print("\n".join(out))
