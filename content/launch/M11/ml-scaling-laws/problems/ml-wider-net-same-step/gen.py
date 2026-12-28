import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, nmax, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
left = 70000
for c in range(t):
    n = nmax if kind == "full" else rng.randint(1, nmax)
    d = rng.randint(1, 16 if kind == "full" else 4)
    if n * n + n * d > left:
        n, d = 1, 1
    left -= n * n + n * d
    if kind == "base":
        n0 = n
    elif kind == "full":
        n0 = rng.choice([1, 8, 32])
    else:
        n0 = rng.randint(1, max(1, n))
    eta = rng.choice([0.001, 0.01, 0.03, 0.1]) if kind != "full" else 0.001
    y = round(rng.uniform(-5, 5), 3)
    r = lambda: "%.4f" % max(-5.0, min(5.0, rng.gauss(0, 1)))
    out.append("%d %d %d %s %s" % (n, d, n0, eta, y))
    out.append(" ".join(r() for _ in range(d)))
    out += [" ".join(r() for _ in range(d)) for _ in range(n)]
    out += [" ".join(r() for _ in range(n)) for _ in range(n)]
    out.append(" ".join(r() for _ in range(n)))
print("\n".join(out))
