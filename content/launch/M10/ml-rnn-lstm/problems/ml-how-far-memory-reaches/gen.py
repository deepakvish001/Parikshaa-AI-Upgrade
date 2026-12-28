import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, d, k, kind = A
def mat(rows, cols, size):
    return [" ".join("%.4f" % rng.uniform(-size, size) for _ in range(cols)) for _ in range(rows)]


out = [str(t)]
for _ in range(t):
    if kind in ("full", "keep"):
        s, b, c = T, d, k
    else:
        s, b, c = rng.randint(1, T), rng.randint(1, d), rng.randint(1, k)
    if kind == "scalar":
        c = 1
    gain = {"fade": 0.6, "grow": 1.8, "full": 0.9}.get(kind, 1.2)
    floor = {"fade": 0.0137, "grow": 1.2345, "full": 0.0011, "keep": 0.9173}.get(kind, rng.choice([0.0573, 0.3179, 0.9371, 7.7713]))
    out.append("%d %d %d %.4f" % (s, b, c, floor))
    out += mat(s, b, 0.3 if kind in ("grow", "keep") else 1)
    out += mat(1, c, 0.5) + mat(b, c, 0.1 if kind == "keep" else 1 / b ** 0.5)
    if kind == "keep":
        order = list(range(c))
        rng.shuffle(order)
        for i in range(c):
            out.append(" ".join("%.4f" % ((0.9995 if i % 2 else -0.9995) if order[i] == j else 0) for j in range(c)))
    else:
        out += mat(c, c, 1.73 * gain / c ** 0.5)
    out += mat(1, c, 0 if kind == "keep" else 0.3)
print("\n".join(out))
