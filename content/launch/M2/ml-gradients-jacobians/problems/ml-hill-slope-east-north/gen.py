import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 100 if kind in ("full", "wide") else 5
    num = (lambda: "%d" % rng.randint(-top, top)) if kind == "small" else (lambda: "%.2f" % rng.uniform(-top, top))
    coef = [num() for _ in range(6)]
    if kind == "mixed":
        coef[0] = coef[2] = "0"
    if kind == "squares":
        coef[1] = "0"
    out += [str(m), " ".join(coef)]
    out += [num() + " " + num() for _ in range(m)]
print("\n".join(out))
