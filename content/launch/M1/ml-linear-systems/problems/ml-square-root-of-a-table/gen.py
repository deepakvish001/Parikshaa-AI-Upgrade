import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from fractions import Fraction
seed, t, n, kind = A[0], A[1], A[2], A[3]


def clear(S):
    big = max(1, max(abs(v) for r in S for v in r))
    M = [[Fraction(v) for v in r] for r in S]
    for k in range(len(S)):
        p = M[k][k]
        if p <= 0:
            return True
        if p < Fraction(big, 10 ** 4):
            return False
        for i in range(k + 1, len(S)):
            f = M[i][k] / p
            M[i] = [v - f * w for v, w in zip(M[i], M[k])]
    return True


def small(s):
    r = s if kind == "root" else max(1, s - rng.randint(0, 2))
    B = [[rng.randint(-4, 4) for _ in range(r)] for _ in range(s)]
    S = [[sum(x * y for x, y in zip(B[i], B[j])) for j in range(s)] for i in range(s)]
    if kind == "any":
        i = rng.randrange(s)
        S[i][i] += rng.randint(-3, 6)
    if kind == "root":
        for i in range(s):
            S[i][i] += rng.randint(1, 3)
    return S


def large(s):
    stop = {"good": s, "late": s - 1, "zero": rng.randint(s // 2, s - 1)}[kind]
    D = [rng.randint(1, 7) if i < stop else (0 if kind == "zero" or rng.random() < 0.5 else -1) for i in range(s)]
    L = [{i: 10} for i in range(s)]
    for i in range(1, s):
        for j in rng.sample(range(i), min(i, 4)):
            L[i][j] = rng.choice([-2, -1, 1, 2])
    return [[sum(v * L[j][m] * D[m] for m, v in L[i].items() if m in L[j]) for j in range(s)] for i in range(s)]


out = [str(t)]
for _ in range(t):
    if kind in ("good", "late", "zero"):
        S = large(n)
    else:
        S = small(rng.randint(1, n))
        while not clear(S):
            S = small(rng.randint(1, n))
    out.append(str(len(S)))
    out += [" ".join(map(str, r)) for r in S]
    out.append(" ".join(str(rng.randint(-999, 999)) for _ in S))
print("\n".join(out))
