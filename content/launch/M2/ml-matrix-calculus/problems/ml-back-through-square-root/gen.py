import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    N = n if kind == "full" else rng.randint(1, n)
    size = 1.0 if kind == "full" else rng.choice([0.5, 1.0, 20.0])
    if kind == "diag":
        T = [[size * rng.uniform(0.5, 3) if i == j else 0.0 for j in range(N)] for i in range(N)]
    else:
        M = [[rng.gauss(0, 1) for _ in range(N)] for _ in range(N)]
        T = [[size * (sum(a * b for a, b in zip(M[max(i, j)], M[min(i, j)])) / N + (0.5 if i == j else 0)) if j <= i else 0.0 for j in range(N)] for i in range(N)]
        T = [[T[max(i, j)][min(i, j)] for j in range(N)] for i in range(N)]
    out.append(str(N))
    out += [" ".join("%.5f" % v for v in row) for row in T]
    junk = 0 if kind == "clean" else 50
    out += [" ".join("%.2f" % (rng.uniform(-5, 5) if j <= i else rng.uniform(-1, 1) * junk) for j in range(N)) for i in range(N)]
print("\n".join(out))
