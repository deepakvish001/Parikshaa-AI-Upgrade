import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["leaky", "elu", "gelu", "silu", "softplus"]
out = [str(t)]
for c in range(t):
    m = n if kind in ("full", "far") else rng.randint(1, n)
    zs = []
    for _ in range(m):
        if kind == "whole":
            zs.append(rng.randint(-3, 3))
        elif kind == "far" and rng.random() < 0.6:
            zs.append(rng.choice([-1, 1]) * rng.uniform(30, 1000))
        else:
            zs.append(rng.uniform(-6, 6))
    out += ["%s %.2f %d" % (names[c % 5], rng.uniform(0.01, 3), m), " ".join("%.4f" % z for z in zs)]
print("\n".join(out))
