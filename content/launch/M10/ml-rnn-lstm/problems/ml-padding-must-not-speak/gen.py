import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def mat(r, c, s):
    return [" ".join("%.3f" % rng.uniform(-s, s) for _ in range(c)) for _ in range(r)]


seed, t, n, T0, D, H = A[:6]
kind = A[6]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    N, T = (n, T0) if full else (rng.randint(1, n), rng.randint(1, T0))
    d, k = (D, H) if full else (rng.randint(1, D), rng.randint(1, H))
    masks = []
    for _ in range(N):
        size = rng.randint(0, T)
        style = kind if kind in ("right", "left", "holes", "none", "all") else rng.choice(["right", "left", "holes"])
        if style == "right":
            m = [1] * size + [0] * (T - size)
        elif style == "left":
            m = [0] * (T - size) + [1] * size
        elif style == "none":
            m = [0] * T
        elif style == "all":
            m = [1] * T
        else:
            m = [int(rng.random() < 0.6) for _ in range(T)]
        masks.append(m)
    out.append("%d %d %d %d" % (N, T, d, k))
    out += [" ".join(map(str, m)) for m in masks]
    for m in masks:
        out.append(" ".join("%.2f" % rng.uniform(-2, 2) if real else "%d" % rng.randint(-900, 900) for real in m for _ in range(d)))
    out += mat(d, k, 1.0) + mat(k, k, 1.2 / k ** 0.5) + mat(1, k, 0.5)
print("\n".join(out))
