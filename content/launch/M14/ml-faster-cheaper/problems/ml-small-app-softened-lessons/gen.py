import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, kind = A
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    a = n if full else rng.randint(1, n)
    k = c if full else rng.randint(2, c)
    T = rng.choice([5, 10, 15, 20, 40, 80, 200]) / 10
    mix = rng.choice([0, 25, 30, 50, 70, 90, 100]) / 100
    if full:
        T, mix = rng.choice([20, 30, 40]) / 10, 0.6
    top = 200000 if kind in ("huge", "fullhuge") else 500
    out.append("%d %d %g %g" % (a, k, T, mix))
    Z = [[rng.randint(-top, top) for _ in range(k)] for _ in range(a)]
    if kind == "same":
        V = [list(z) for z in Z]
    elif kind == "shift":
        V = [[v + 100 for v in z] for z in Z]
    else:
        V = [[rng.randint(-top, top) for _ in range(k)] for _ in range(a)]
    out += [" ".join("%g" % (v / 100) for v in row) for row in Z + V]
    bare = 1.0 if kind == "bare" else 0.3
    out.append(" ".join(str(-1 if rng.random() < bare else rng.randint(0, k - 1)) for _ in range(a)))
print("\n".join(out))
