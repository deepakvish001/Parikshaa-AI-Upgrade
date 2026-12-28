import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, v, c, d, l, q, n, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    V = v if full else rng.randint(2, v)
    C = c if full else rng.randint(1, c)
    D = d if full else rng.randint(2, d)
    L = l if full else rng.randint(1, l)
    Q = q if full else rng.randint(1, q)
    heads = 4 if full else rng.choice([h for h in range(1, D + 1) if D % h == 0])
    if kind == "heads":
        heads = D
    count = V * D + C * D + L * (12 * D * D + 13 * D) + 2 * D
    top = 0.4 if full else 4 if kind == "loud" else 1
    out.append("%d %d %d %d %d %d" % (V, C, D, heads, L, Q))
    out.append(" ".join("%.2f" % rng.uniform(-top, top) for _ in range(count)))
    for _ in range(Q):
        N = rng.randint(C, max(C, n)) if kind == "long" else rng.randint(max(1, n // 2), n) if full else rng.randint(1, n)
        out.append(" ".join(map(str, [N, rng.randint(1, min(V, 10))] + [rng.randrange(V) for _ in range(N)])))
print("\n".join(out))
