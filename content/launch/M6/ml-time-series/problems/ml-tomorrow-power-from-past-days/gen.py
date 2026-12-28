import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = 5 if kind == "full" else rng.randint(1, 4)
    top = 100 if kind == "full" else max(4, min(100, m))
    lags = rng.sample(range(1, top + 1), k)
    if kind == "full":
        w = rng.choice([7, 200])
    elif kind == "wide":
        w = rng.randint(max(1, min(200, m // 2)), max(1, min(200, m)))
    elif kind == "short":
        w = 1
    else:
        w = rng.randint(1, max(1, min(200, m // 2)))
    if kind == "whole" or (kind != "full" and rng.random() < 0.3):
        load = [str(rng.randint(0, 900)) for _ in range(m)]
    else:
        load = ["%.2f" % (rng.randint(0, 1000000) / 100) for _ in range(m)]
    out += ["%d %d %d" % (m, k, w), " ".join(map(str, lags)), " ".join(load)]
print("\n".join(out))
