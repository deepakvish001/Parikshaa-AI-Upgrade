import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def mat(r, c, s):
    return [" ".join("%.3f" % rng.uniform(-s, s) for _ in range(c)) for _ in range(r)]


seed, t, n, T0, D0, F0, B0, K0 = A[:8]
kind = A[8]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, T, D, F, B, K = n, T0, D0, F0, B0, K0
    else:
        N, T, D, F, B, K = [rng.randint(1, v) for v in (n, T0, D0, F0, B0, K0)]
    if kind == "square":
        B = F
    lengths = [rng.randint(0, T) for _ in range(N)]
    if kind == "same":
        lengths = [T] * N
    if kind == "short":
        lengths = [rng.randint(0, (T + 1) // 2) for _ in range(N)]
    if kind == "none":
        lengths = [0] * N
    if kind == "full":
        lengths[0] = T
    out += ["%d %d %d %d %d %d" % (N, T, D, F, B, K), " ".join(map(str, lengths))]
    for size in lengths:
        out.append(" ".join("%.2f" % rng.uniform(-2, 2) if p < size else "%d" % rng.randint(-900, 900) for p in range(T) for _ in range(D)))
    out += mat(D, F, 1.0) + mat(F, F, 1.2 / F ** 0.5) + mat(1, F, 0.5)
    out += mat(D, B, 1.0) + mat(B, B, 1.2 / B ** 0.5) + mat(1, B, 0.5)
    out += mat(F + B, K, 2.0)
print("\n".join(out))
