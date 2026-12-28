import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, N, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    n = N if kind in ("full", "near", "cross", "root", "wide", "knot") else rng.randint(1, N)
    top = {"mix": 9, "tie": 1, "neg": 9, "wide": 99, "knot": 99}.get(kind, 100000)
    low = -top if kind != "tie" else 0
    high = top if kind != "neg" else -1
    s = [[rng.randint(low, high) for _ in range(n + 1)] for _ in range(n + 1)]
    if kind == "near":
        for h in range(n + 1):
            for m in range(n + 1):
                s[h][m] = rng.randint(-3000, 3000) - 900 * abs(h - m)
    if kind == "cross":
        for m in range(1, n + 1):
            s[(m + n // 2) % (n + 1)][m] = 100000 - rng.randint(0, 50)
    if kind == "knot":
        for m in range(1, n + 1):
            s[(m + n // 2) % (n + 1)][m] = 99 - rng.randint(0, 2)
    if kind == "root":
        s[0] = [100000 - rng.randint(0, 9) for _ in range(n + 1)]
    if kind != "neg":
        for i in range(n + 1):
            s[i][i] = s[i][0] = rng.choice([0, 100000])
    out.append(str(n))
    out += [" ".join(map(str, r)) for r in s]
print("\n".join(out))
