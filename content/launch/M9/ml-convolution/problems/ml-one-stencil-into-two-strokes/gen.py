import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np
seed, t, side, k, kind = A[0], A[1], A[2], A[3], A[4]


def clear(K):
    s = np.linalg.svd(np.array(K, dtype=float), compute_uv=False)
    return len(s) < 2 or s[0] == 0 or s[1] <= 0.97 * s[0]


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "purefull")
    kh = k if full else rng.randint(1, k)
    kw = max(1, k - 20) if full else rng.randint(1, k)
    H = side if full else rng.randint(kh, max(kh, side))
    W = side if full else rng.randint(kw, max(kw, side))
    for _ in range(200):
        c = [rng.randint(-9, 9) for _ in range(kh)]
        r = [rng.randint(-9, 9) for _ in range(kw)]
        if kind == "full":
            K = [[a * b + rng.randint(-9, 9) for b in r] for a in c]
        elif kind in ("pure", "purefull"):
            K = [[a * b for b in r] for a in c]
        elif kind == "near":
            K = [[a * b for b in r] for a in c]
            K[rng.randrange(kh)][rng.randrange(kw)] += rng.choice([-1, 1])
        else:
            K = [[rng.randint(-9, 9) for _ in range(kw)] for _ in range(kh)]
        if clear(K):
            break
    else:
        K = [[3] * kw for _ in range(kh)]
    top = 9 if full else 255
    out.append("%d %d %d %d" % (kh, kw, H, W))
    out += [" ".join(map(str, row)) for row in K]
    out += [" ".join(str(rng.randint(0, top)) for _ in range(W)) for _ in range(H)]
print("\n".join(out))
