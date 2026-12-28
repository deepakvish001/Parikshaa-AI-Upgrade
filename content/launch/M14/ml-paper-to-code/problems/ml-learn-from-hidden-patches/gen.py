import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]


def table(rows, cols, size=1.0, form="%.2f"):
    return [" ".join(form % rng.uniform(-size, size) for _ in range(cols)) for _ in range(rows)]


out = [str(t)]
for _ in range(t):
    if kind == "full":
        B, H, W, C, p, percent, d = 8, 48, 64, 1, 8, 75, 16
        if A[0] % 2:
            B, H, W, C, p, percent, d = 3, 96, 48, 3, 16, 60, 16
    elif kind == "many":
        B, C, p, d = 2, rng.randint(1, 3), 2, 4
        H, W, percent = 2 * rng.randint(2, 6), 2 * rng.randint(2, 6), rng.randint(20, 95)
    else:
        B, C, p, d = rng.randint(1, 2), rng.randint(1, 2), rng.randint(1, 2), rng.randint(1, 2)
        if p == 1:
            C = 2
        H, W = p * rng.randint(1, 3), p * rng.randint(1, 3)
        percent = rng.randint(0, 99) if kind != "half" else rng.choice([25, 50, 75])
    n, size = (H // p) * (W // p), p * p * C
    keep = max(1, n * (100 - percent) // 100)
    out.append("%d %d %d %d %d %d %d" % (B, H, W, C, p, percent, d))
    out += table(B * H, W * C, 2.0, "%.1f")
    if kind in ("tie", "many"):
        out += [" ".join("%.1f" % (rng.randint(1, 3) / 10) for _ in range(n)) for _ in range(B)]
    else:
        out += [" ".join("%.4f" % rng.random() for _ in range(n)) for _ in range(B)]
    out += table(B * keep, d) + table(1, d) + table(n, d) + table(n, n, 0.3 if n > 40 else 1.0) + table(d, size)
print("\n".join(out))
