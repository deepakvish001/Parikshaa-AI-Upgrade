import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, b, l, s, d, m, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    B = b if full else rng.randint(1, b)
    T = l if full else rng.randint(1, l)
    S = s if full else rng.randint(1, s)
    D = d if full else rng.randint(1, d)
    M = m if full else rng.randint(1, m)
    heads = rng.choice([h for h in range(1, D + 1) if D % h == 0]) if not full else 4
    if kind == "single":
        T = 1
    lens = [rng.randint(1, S) for _ in range(B)]
    if kind == "all":
        lens = [S] * B
    top = 60 if kind == "loud" else 2
    w = 1.5 if kind == "loud" else 0.3 if full else 1
    row = lambda n, hi: " ".join("%.2f" % rng.uniform(-hi, hi) for _ in range(n))
    out += ["%d %d %d %d %d %d" % (B, T, S, D, heads, M), " ".join(map(str, lens))]
    out += [row(D, 2) for _ in range(B * T)]
    for n in lens:
        out += [row(D, top) for _ in range(n)] + [row(D, 100) for _ in range(S - n)]
    out += [row(D, w) for _ in range(8 * D)] + [row(M, w) for _ in range(D)] + [row(D, w) for _ in range(M)]
print("\n".join(out))
