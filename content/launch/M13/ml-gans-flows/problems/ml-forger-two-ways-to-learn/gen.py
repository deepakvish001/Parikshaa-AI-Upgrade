import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    b = n if kind == "full" else rng.randint(1, n)

    def score(side):
        if kind == "far":
            return rng.choice([-1, 1]) * rng.uniform(30, 1000)
        if kind == "caught":
            return side * rng.uniform(3, 60)
        if kind == "whole":
            return rng.randint(-3, 3)
        return rng.gauss(side, 3)

    out += ["%d %d" % (a, b), " ".join("%.4f" % score(1) for _ in range(a)), " ".join("%.4f" % score(-1) for _ in range(b))]
print("\n".join(out))
