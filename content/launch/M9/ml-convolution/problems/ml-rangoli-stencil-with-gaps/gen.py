import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    while True:
        H, W = (n, n) if kind == "full" else (rng.randint(1, n), rng.randint(1, n))
        kh, kw = (k, k) if kind == "full" else (rng.randint(1, k), rng.randint(1, k))
        s = [1, 1] if kind == "full" else [rng.randint(1, 3) for _ in range(2)]
        p = [k // 2, k // 2 - 1] if kind == "full" else [rng.randint(0, 3) for _ in range(2)]
        d = [1, 1] if kind == "full" else [rng.randint(1, 3) for _ in range(2)]
        if kind == "wide":
            s, d = [1, rng.randint(3, 6)], [rng.randint(2, 4), 1]
        if kind == "nopad":
            p = [0, 0]
        if H + 2 * p[0] > d[0] * (kh - 1) and W + 2 * p[1] > d[1] * (kw - 1):
            break
    top = 99 if kind in ("full", "wide") else 9
    fill = rng.choice([-1, 1]) * rng.randint(1, top)
    out.append(" ".join(map(str, [H, W, kh, kw] + s + p + d + [fill])))
    for _ in range(H):
        out.append(" ".join(str(rng.randint(-top, top)) for _ in range(W)))
    for _ in range(kh):
        out.append(" ".join(str(rng.randint(-9, 9)) for _ in range(kw)))
print("\n".join(out))
