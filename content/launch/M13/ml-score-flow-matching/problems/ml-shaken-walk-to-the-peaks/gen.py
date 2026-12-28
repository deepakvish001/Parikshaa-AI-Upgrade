import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, K, L, T, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out = [str(t)]
f = lambda row: " ".join("%.4f" % v for v in row)
for _ in range(t):
    full = kind in ("full", "farfull")
    a, b, k, l, s = (n, d, K, L, T) if full else [rng.randint(1, v) for v in (n, d, K, L, T)]
    sig = sorted((round(rng.uniform(0.3, 4), 2) for _ in range(l)), reverse=True)
    if kind == "up":
        sig.reverse()
    eps = max(0.01, int(rng.uniform(0.1, 0.9) * sig[-1] ** 2 * 100) / 100)
    if eps > sig[-1] ** 2:
        eps = 0.01
    reach = 900 if kind in ("far", "farfull") else 4
    out.append("%d %d %d %d %d %.2f" % (a, b, k, l, s, eps))
    out.append(f([rng.choice([0.2, 1, 1, 3, 20]) for _ in range(k)]))
    out.append(f([rng.choice([0.05, 0.3, 1, 5]) for _ in range(k)]))
    out.append(f(sig))
    out += [f([rng.uniform(-5, 5) for _ in range(b)]) for _ in range(k)]
    out += [f([rng.uniform(-reach, reach) for _ in range(b)]) for _ in range(a)]
    out += [f([rng.gauss(0, 1) for _ in range(b)]) for _ in range(l * s * a)]
print("\n".join(out))
