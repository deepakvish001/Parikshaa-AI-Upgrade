import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    b = n if kind == "full" else rng.randint(1, n)

    def side(size, spread):
        if kind == "whole":
            pos = [rng.randint(-3, 3) for _ in range(size)]
        elif kind == "middle":
            pos = [s * spread * rng.uniform(0.5, 1) for s in ([-1, 1] * size)[:size]]
        else:
            pos = [rng.uniform(-1000, 1000) if kind == "full" else rng.gauss(0, spread) for _ in range(size)]
        if kind == "sorted":
            pos.sort()
        top = 1000 if kind == "full" else 6
        w = [0 if kind == "zeros" and rng.random() < 0.5 else rng.randint(0 if kind == "whole" else 1, top) for _ in range(size)]
        if sum(w) == 0:
            w[rng.randrange(size)] = 1
        return [" ".join("%.3f" % p for p in pos), " ".join(map(str, w))]

    out += ["%d %d" % (a, b)] + side(a, 2) + side(b, 9)
print("\n".join(out))
