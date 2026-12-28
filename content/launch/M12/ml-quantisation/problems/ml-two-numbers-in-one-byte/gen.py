import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = rng.choice(["any", "neg", "pos", "low", "ends"]) if kind == "mix" else kind
    if kind == "odd":
        m = m - 1 + m % 2
    pick = {"neg": range(-8, 0), "pos": range(0, 8), "low": [-8], "ends": [-8, 7]}.get(k, range(-8, 8))
    q = [rng.choice(pick) for _ in range(m)]
    if k in ("low", "ends"):
        v = [rng.choice([-128, 127]) if k == "ends" else -128 for _ in range(m)]
    else:
        v = [rng.randint(-128, 127) for _ in range(m)]
    out += ["%d %.4f" % (m, rng.randint(1, 10000) / 10000), " ".join(map(str, q)), " ".join(map(str, v))]
print("\n".join(out))
