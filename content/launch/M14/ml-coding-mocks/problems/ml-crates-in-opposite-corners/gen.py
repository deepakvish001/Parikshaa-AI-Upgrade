import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = 200 if kind == "full" else rng.randint(1, n)
    k = n if kind == "full" else rng.randint(1, n)
    big = 10000 if kind == "full" else (1000 if kind == "corners" else rng.choice([3, 6, 12]))

    def box(side):
        if kind == "corners":
            half = big // 2
            lo = 0 if side == 0 else half + 1
            x, y = sorted(rng.randint(lo, lo + half - 1) for _ in range(2)), sorted(rng.randint(lo, lo + half - 1) for _ in range(2))
        elif kind == "full":
            a, b = rng.randint(0, 9000), rng.randint(0, 9000)
            x, y = (a, a + rng.randint(1, 1000)), (b, b + rng.randint(1, 1000))
        else:
            x, y = sorted(rng.randint(0, big) for _ in range(2)), sorted(rng.randint(0, big) for _ in range(2))
            if kind == "flat" and rng.random() < 0.5:
                x = (x[0], x[0])
        return "%d %d %d %d" % (x[0], y[0], x[1], y[1])

    out += ["%d %d" % (m, k)] + [box(0) for _ in range(m)] + [box(1) for _ in range(k)]
print("\n".join(out))
