import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def mat(r, c, s):
    return [" ".join("%.3f" % rng.uniform(-s, s) for _ in range(c)) for _ in range(r)]


seed, t, n, T0, D0, H0, K0 = A[:7]
kind = A[7]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, T, D, H, K = n, T0, D0, H0, K0
    else:
        N, T, D, H, K = [rng.randint(1, v) for v in (n, T0, D0, H0, K0)]
    if kind != "full" and kind != "one":
        K = max(K, 2)
    if kind == "long":
        N, T = 1, T0
    share = {"few": 0.15, "all": 1.0, "last": 0.0}.get(kind, 0.7)
    Y = [[rng.randrange(K) if rng.random() < share else -1 for _ in range(T)] for _ in range(N)]
    if kind == "last":
        for row in Y:
            row[-1] = rng.randrange(K)
    if all(v < 0 for row in Y for v in row):
        Y[rng.randrange(N)][-1] = rng.randrange(K)
    out.append("%d %d %d %d %d" % (N, T, D, H, K))
    out += [" ".join("%.2f" % rng.uniform(-2, 2) for _ in range(T * D)) for _ in range(N)]
    out += [" ".join(map(str, row)) for row in Y]
    out += mat(D, H, 1.0) + mat(H, H, 1.6 / H ** 0.5) + mat(1, H, 0.5)
    top = 900.0 if kind == "loud" else 2.0
    out += mat(H, K, top) + mat(1, K, top / 2)
print("\n".join(out))
