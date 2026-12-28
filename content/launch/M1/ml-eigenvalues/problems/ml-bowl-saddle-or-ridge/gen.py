import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "thin")
    m = n if big else rng.randint(1, n)
    want = rng.choice(["up", "part", "mixed", "any"]) if kind == "mix" else {"full": rng.choice(["heavy", "one"]), "thin": "part"}.get(kind, kind)
    if want == "any":
        S = [[rng.randint(-3, 3) for _ in range(m)] for _ in range(m)]
        S = [[S[min(i, j)][max(i, j)] for j in range(m)] for i in range(m)]
    elif want in ("heavy", "one"):
        S = [[0] * m for _ in range(m)]
        for i in range(m):
            for j in range(i):
                S[i][j] = S[j][i] = rng.randint(-2, 2)
            S[i][i] = 2 * m + rng.randint(1, 90)
        if want == "one":
            i = rng.randrange(m)
            S[i][i] = -S[i][i]
    else:
        rank = m if want != "part" else max(0, m - 1 - rng.randrange(2)) if not big else m // 2
        B = [[rng.randint(-1, 1) for _ in range(m)] for _ in range(rank)]
        signs = [rng.choice([-1, 1]) if want == "mixed" else 1 for _ in range(rank)]
        S = [[sum(s * b[i] * b[j] for s, b in zip(signs, B)) for j in range(m)] for i in range(m)]
    if rng.random() < 0.5:
        S = [[-v for v in r] for r in S]
    reach = 0 if kind == "same" else 5
    for i in range(m):
        for j in range(i):
            c = rng.randint(-reach, reach)
            S[i][j] += c
            S[j][i] -= c
    out.append(str(m))
    out += [" ".join(map(str, r)) for r in S]
print("\n".join(out))
