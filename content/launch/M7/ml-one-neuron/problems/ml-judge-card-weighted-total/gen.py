import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "bias")
    m, k = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    if kind == "square":
        m = k
    top = 10 if kind in ("mix", "square") else 100
    big = 5 if kind == "mix" else 100
    w = [round(rng.uniform(-big, big), 2) for _ in range(k)]
    b = round(rng.uniform(-big, big), 2)
    if kind == "nobias":
        b = 0.0
    if kind == "bias":
        b = 100.0
        w = [round(v / 100, 2) for v in w]
    if kind == "negative":
        w = [-abs(v) for v in w]
    out += ["%d %d %.2f" % (m, k, b), " ".join("%.2f" % v for v in w)]
    for _ in range(m):
        out.append(" ".join(str(rng.randint(0, top)) for _ in range(k)))
print("\n".join(out))
