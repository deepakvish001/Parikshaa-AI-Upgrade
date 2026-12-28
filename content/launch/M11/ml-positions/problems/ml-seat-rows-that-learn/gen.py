import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def table(rows, cols):
    for _ in range(rows):
        out.append(" ".join("%.2f" % rng.uniform(-9, 9) for _ in range(cols)))


for _ in range(t):
    B, T, d = rng.randint(1, n), rng.randint(1, n), rng.randint(1, 4)
    if kind == "tall":
        B, T, d = n, 4, 2
    if kind == "wide":
        B, T, d = 3, n, 6
    lens = [rng.randint(0, T) for _ in range(B)]
    if kind == "full":
        lens = [T] * B
    if kind == "short":
        lens = [rng.randint(0, min(2, T)) for _ in range(B)]
    L = max(1, max(lens)) + (0 if kind == "tight" else rng.randint(0, 3))
    out.append("%d %d %d %d" % (B, T, d, L))
    for k in lens:
        out.append(" ".join(["0"] * (T - k) + ["1"] * k))
    table(B * T, d)
    table(L, d)
    table(B * T, d)
print("\n".join(out))
