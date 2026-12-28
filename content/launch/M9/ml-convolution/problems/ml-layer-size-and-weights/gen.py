import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "large":
        g = rng.choice([1, 2, 4, 8, 16, 32, 64])
        c = [g * rng.randint(1, 4096 // g) for _ in range(2)]
        n = [rng.randint(5000, 10000) for _ in range(2)]
        k, s, d = ([rng.randint(1, m) for _ in range(2)] for m in (50, 100, 100))
        p = [rng.randint(0, 100) for _ in range(2)]
    else:
        g = rng.randint(1, 4)
        c = [g * rng.randint(1, 4) for _ in range(2)]
        if kind == "split" or rng.random() < 0.1:
            c[rng.randint(0, 1)] += rng.randint(0, 2)
        n = [rng.randint(1, 14) for _ in range(2)]
        k = [rng.randint(1, 4) for _ in range(2)]
        s = [rng.randint(1, 4) for _ in range(2)]
        p = [rng.randint(0, 2) for _ in range(2)]
        d = [rng.randint(1, 3) for _ in range(2)]
        if kind != "tight":
            n = [max(a, 1 + e * (b - 1) - 2 * q) for a, b, e, q in zip(n, k, d, p)]
        else:
            n = [max(1, 1 + e * (b - 1) - 2 * q + rng.randint(-2, 1)) for b, e, q in zip(k, d, p)]
    out.append(" ".join(map(str, c + n + k + s + p + d + [g, rng.randint(0, 1)])))
print("\n".join(out))
