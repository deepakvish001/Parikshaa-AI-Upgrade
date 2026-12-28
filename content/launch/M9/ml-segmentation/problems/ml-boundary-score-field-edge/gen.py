import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, side, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def blob(H, W, shift):
    a, b = H * 0.5 + shift, W * 0.5 - shift
    u, v = H * rng.uniform(0.2, 0.5), W * rng.uniform(0.2, 0.5)
    return [[1 if ((r - a) / u) ** 2 + ((c - b) / v) ** 2 <= 1 else 0 for c in range(W)] for r in range(H)]


for i in range(t):
    if kind in ("noise", "corners", "fields"):
        H, W = side, 249000 // t // side
        Q = 200
    else:
        H, W = rng.randint(1, side), rng.randint(1, side + 4)
        Q = rng.randint(1, 5)
    if kind in ("blob", "fields"):
        truth, guess = blob(H, W, 0), blob(H, W, rng.uniform(-side / 6, side / 6))
        for _ in range(rng.randint(0, 2)):
            guess[rng.randrange(H)][rng.randrange(W)] = 1
    elif kind == "corners":
        truth = [[1 if r < 2 and c < 3 else 0 for c in range(W)] for r in range(H)]
        guess = [[1 if rng.random() < 0.5 else 0 for c in range(W)] for r in range(H)]
    else:
        fill = {"noise": 0.6, "few": 0.12, "thick": 0.8}[kind]
        truth = [[1 if rng.random() < fill else 0 for _ in range(W)] for _ in range(H)]
        guess = [[1 if rng.random() < fill else 0 for _ in range(W)] for _ in range(H)]
        if kind == "few" and i % 7 == 0:
            guess = [[0] * W for _ in range(H)]
        if kind == "few" and i % 14 == 0:
            truth = [[0] * W for _ in range(H)]
    if kind in ("corners", "fields"):
        ds = [rng.randint(0, 9000) / 10 if j % 2 else rng.randint(0, 60) / 2 for j in range(Q)]
    else:
        ds = [rng.choice([0, 1, 1.4, 1.5, 2, 2.2, 2.3, 2.8, 2.9, 3, 4, 5, 7.5]) for _ in range(Q)]
    out += ["%d %d %d" % (H, W, Q), " ".join("%g" % d for d in ds)]
    out += ["".join(map(str, row)) for row in truth + guess]
print("\n".join(out))
