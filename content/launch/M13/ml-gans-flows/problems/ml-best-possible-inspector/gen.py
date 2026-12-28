import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, w, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (w, k) if kind == "full" else (rng.randint(1, w), rng.randint(1, k))

    def row(side):
        if kind == "apart":
            r = [rng.randint(1, 9) if i % 2 == side else 0 for i in range(b)]
        elif kind == "holes":
            r = [rng.randint(1, 9) if rng.random() < 0.3 else 0 for _ in range(b)]
        elif kind == "full":
            r = [rng.randint(0, 1000) for _ in range(b)]
        else:
            r = [rng.randint(0, 6) * (1 + 4 * side) for _ in range(b)]
        if sum(r) == 0:
            r[rng.randrange(b)] = rng.randint(1, 9)
        return r

    real = [row(0) for _ in range(a)]
    if kind == "same":
        fake = [[x * (i % 7 + 1) for x in r] for i, r in enumerate(real)]
    else:
        fake = [row(1) for _ in range(a)]
    out.append("%d %d" % (a, b))
    out += [" ".join(map(str, r)) for r in real + fake]
print("\n".join(out))
