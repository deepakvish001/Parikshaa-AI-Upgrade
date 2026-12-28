import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    N, M = (n, m) if kind == "full" else (rng.randint(1, n), rng.randint(1, m))
    size = 1 if kind == "full" else rng.choice([1, 1, 10])
    T = [[rng.uniform(-1, 1) * size for _ in range(N)] for _ in range(N)]
    for i in range(N):
        T[i][i] = rng.choice([-1, 1]) * (sum(abs(v) for v in T[i]) * 0.7 + size)
    if kind == "sym":
        T = [[T[max(i, j)][min(i, j)] for j in range(N)] for i in range(N)]
        for i in range(N):
            T[i][i] = sum(abs(v) for v in T[i]) + size
    if kind in ("shuffled", "full"):
        rng.shuffle(T)
    out.append("%d %d" % (N, M))
    out += [" ".join("%.3f" % v for v in row) for row in T]
    top = 9 if kind == "full" else 20
    out += [" ".join("%.1f" % rng.uniform(-top, top) for _ in range(N)) for _ in range(2 * M)]
print("\n".join(out))
