import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    while True:
        T = n if kind == "full" else rng.randint(1, n)
        if kind == "full":
            a, b = 0.0001, round(rng.uniform(0.0002, 0.02), 6)
        elif kind == "flat":
            a = b = round(rng.uniform(0, 0.6), 2)
        elif kind == "none":
            a, b = 0.0, round(rng.uniform(0, 0.02), 4)
        else:
            a, b = sorted(round(rng.uniform(0, 0.9), 3) for _ in range(2))
        cut = round(rng.uniform(0.01, 0.4), 3) if kind == "none" else round(rng.uniform(0.02, 0.98), 5)
        share, ok = 1.0, True
        for d in range(T):
            share *= 1 - (a if T == 1 else a + (b - a) * d / (T - 1))
            ok = ok and abs(share - cut) > 2e-9
        if ok:
            break
    out.append("%d %.6f %.6f %.6f" % (T, a, b, cut))
print("\n".join(out))
