import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def mat(r, c, s):
    return [" ".join("%.3f" % rng.uniform(-s, s) for _ in range(c)) for _ in range(r)]


seed, t, n, S0, M0, H0, P0, D0, K0, G0 = A[:10]
kind = A[10]
out = [str(t)]
for _ in range(t):
    top = (n, S0, M0, H0, P0, D0, K0, G0)
    N, S, M, H, P, D, K, G = top if kind == "full" else [rng.randint(1, v) for v in top]
    if kind != "full" and kind != "one":
        K = max(K, 2)
    src_len = [rng.randint(1, S) for _ in range(N)]
    tgt_len = [rng.randint(1, M) for _ in range(N)]
    if kind == "same":
        src_len, tgt_len = [S] * N, [M] * N
    share = {"own": 0.0, "truth": 1.0}.get(kind, 0.5)
    out += ["%d %d %d %d" % (N, S, M, H), "%d %d %d %d %d" % (P, D, K, G, rng.randrange(K))]
    out += [" ".join(map(str, src_len)), " ".join(map(str, tgt_len))]
    out += [" ".join(str(rng.randrange(P)) for _ in range(S)) for _ in range(N)]
    out += [" ".join(str(rng.randrange(K)) for _ in range(M)) for _ in range(N)]
    out += [" ".join(str(int(rng.random() < share)) for _ in range(M)) for _ in range(N)]
    out += mat(P, D, 2.0) + mat(D, H, 1.0) + mat(H, H, 1.4 / H ** 0.5) + mat(1, H, 0.4)
    out += mat(K, G, 2.0) + mat(G, H, 1.0) + mat(H, H, 1.0 / H ** 0.5) + mat(1, H, 0.4)
    out += mat(H, K, 2.0) + mat(1, K, 0.5)
print("\n".join(out))
