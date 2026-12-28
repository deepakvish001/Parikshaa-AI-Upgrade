import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, N, T, V, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "long", "crowd")
    n = N if full else rng.randint(1, N)
    T2 = T if full else rng.randint(1, T)
    v = V if full else rng.randint(2, V)
    stalls = {"crowd": 3, "lonely": 4 * n}.get(kind, rng.randint(1, max(1, n // 2)))
    names = [rng.randint(0, 10 ** 9) if kind != "mix" else rng.randint(0, 9) for _ in range(stalls)]
    out.append("%d %d %d" % (n, T2, v))
    for _ in range(n):
        g = names[min(rng.randrange(stalls), rng.randrange(stalls))]
        r = rng.randint(-3, 3) if kind == "ties" else rng.randint(-100, 100) / 10
        mask = [1 if rng.random() < 0.7 else 0 for _ in range(T2)]
        if kind == "tail":
            k = rng.randint(0, T2)
            mask = [1] * k + [0] * (T2 - k)
        tokens = [rng.randrange(v) if m or rng.random() < 0.5 else -1 for m in mask]
        reach = 1000 if kind == "huge" else 3
        out += ["%d %.1f" % (g, r), " ".join(map(str, tokens)), " ".join(map(str, mask))]
        for _ in range(T2):
            out.append(" ".join("%.2f" % (rng.uniform(-1, 1) * reach) for _ in range(v)))
print("\n".join(out))
