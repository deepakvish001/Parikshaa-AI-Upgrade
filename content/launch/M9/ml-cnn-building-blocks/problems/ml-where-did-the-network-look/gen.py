import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]


import math


def clear(maps, W, b, c):
    """No rounding may decide whether map 2 is empty."""
    K, cells_ = len(maps), len(maps[0])
    z = [sum(m) for m in maps]
    s = [b[m] + sum(x * y for x, y in zip(W[m], z)) / cells_ for m in range(len(W))]
    live = [m for m in range(len(W)) if m != c and any(z[k] and W[m][k] != W[c][k] for k in range(K))]
    if not live:
        return True
    best = max(s[m] for m in range(len(W)) if m != c)
    q = [0 if m == c else math.exp(s[m] - best) for m in range(len(W))]
    if max(q[m] for m in live) < 1e-5:
        return False
    a = [sum(q[m] * (W[c][k] - W[m][k]) for m in live) for k in range(K)]
    size = [sum(q[m] * abs(W[c][k] - W[m][k]) for m in live) for k in range(K)]
    v = [sum(a[k] * maps[k][i] for k in range(K)) for i in range(cells_)]
    e = [sum(size[k] * maps[k][i] for k in range(K)) for i in range(cells_)]
    return max(v) > 1e-5 * max(e) or all(y == 0 or x < -1e-5 * y for x, y in zip(v, e))


out = [str(t)]
done = 0
while done < t:
    high, top = 9, 2
    if kind == "full":
        K, h, w, M, height, width = 512, 7, 7, 100, 140, 150
        high, top = 99, 9
    elif kind == "fine":
        K, h, w, M, height, width = 24, 33, 45, 400, 100, 90
    elif kind == "steep":
        K, h, w, M, height, width = 40, 9, 11, 200, 120, 150
        high, top = 99, 99
    else:
        K, h, w, M = rng.randint(1, 4), rng.randint(1, 4), rng.randint(1, 4), rng.randint(2, 5)
        height, width = rng.randint(h, 9), rng.randint(w, 9)
        if kind == "sure":
            high, top = 30, 9
        if kind == "pair":
            M = 2
    c = rng.randrange(M)
    maps = [[rng.randint(0, high) if rng.random() < 0.7 else 0 for _ in range(h * w)] for _ in range(K)]
    W = [[rng.randint(-top, top) for _ in range(K)] for _ in range(M)]
    b = [rng.randint(-top, top) for _ in range(M)]
    if kind == "pair" and rng.random() < 0.5:
        W[1 - c] = [-v for v in W[c]]
    if kind == "pair" and rng.random() < 0.2:
        W[1 - c] = list(W[c])
    if kind in ("sure", "steep"):
        c = max(range(M), key=lambda m: sum(x * sum(y) for x, y in zip(W[m], maps)) / (h * w) + b[m])
    if not clear(maps, W, b, c):
        continue
    done += 1
    out.append(" ".join(map(str, (K, h, w, M, c, height, width))))
    for channel in maps:
        for i in range(h):
            out.append(" ".join(map(str, channel[i * w:i * w + w])))
    for row in W + [b]:
        out.append(" ".join(map(str, row)))
print("\n".join(out))
