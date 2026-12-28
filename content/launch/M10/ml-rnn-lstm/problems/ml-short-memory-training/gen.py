import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def mat(r, c, s):
    return [" ".join("%.3f" % rng.uniform(-s, s) for _ in range(c)) for _ in range(r)]


seed, t, n, T0, D0, H0, k0 = A[:7]
kind = A[7]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, T, D, H, k = n, T0, D0, H0, k0
    else:
        N, T, D, H, k = [rng.randint(1, v) for v in (n, T0, D0, H0, k0)]
    if kind == "wide":
        k = T + rng.randint(0, 3)
    if kind == "odd":
        T = max(T, 3)
        k = rng.randint(2, T - 1)
    if kind == "ones":
        k = 1
    if kind == "first":
        T = 1
    pull = 2.4 if kind == "strong" else 1.5
    out.append("%d %d %d %d %d" % (N, T, D, H, k))
    out += [" ".join("%.2f" % rng.uniform(-1.5, 1.5) for _ in range(T * D)) for _ in range(N)]
    out += [" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(T)) for _ in range(N)]
    out += mat(D, H, 0.8) + mat(H, H, pull / H ** 0.5) + mat(1, H, 0.4) + mat(1, H, 2.0)
print("\n".join(out))
