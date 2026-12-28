import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, g, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    k = g if kind in ("full", "tiny") else rng.randint(1, g)
    if kind == "small":
        c = [rng.randint(1, 4) for _ in range(k)]
        w = [rng.randint(0, 4) for _ in range(k)]
        m = rng.randint(0, 8)
    elif kind == "heavy":
        c = [1] + [rng.randint(1, 50) for _ in range(k - 1)]
        w = [rng.randint(100, 1000000)] + [rng.randint(0, 3) for _ in range(k - 1)]
        m = rng.choice([1, 2, 5, 100, 100000])
    elif kind == "tiny":
        c = [rng.randint(10 ** 11, 10 ** 12) for _ in range(k)]
        w = [rng.randint(1, 1000) for _ in range(k)]
        m = rng.randint(1, 10 ** rng.randint(1, 12))
    elif kind == "full":
        c = [rng.randint(1, 10 ** rng.randint(0, 9)) for _ in range(k)]
        w = [rng.randint(0, 1000000) for _ in range(k)]
        m = rng.randint(10 ** 10, 10 ** 12)
    else:
        c = [rng.randint(1, 10 ** rng.randint(0, 12)) for _ in range(k)]
        w = [rng.randint(0, 10 ** rng.randint(0, 6)) for _ in range(k)]
        m = rng.randint(0, 10 ** rng.randint(0, 12))
    if not any(w):
        w[rng.randrange(k)] = 1
    out += ["%d %d" % (k, m), " ".join(map(str, c)), " ".join(map(str, w))]
print("\n".join(out))
