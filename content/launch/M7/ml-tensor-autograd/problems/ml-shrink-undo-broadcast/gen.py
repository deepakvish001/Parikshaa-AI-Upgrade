import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, cells_max, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        big = rng.choice([[4, 25000 // t], [10, 100, 100 // t], [100000 // t], [2, 5, 10, 1000 // t]])
    elif kind == "ones":
        big = [rng.choice([1, 1, 2, 3]) for _ in range(rng.randint(2, 5))]
    else:
        big = [rng.randint(1, 5) for _ in range(rng.randint(1, 5))]
    while True:
        total = 1
        for s in big:
            total *= s
        if total <= cells_max:
            break
        big[rng.randrange(len(big))] = 1
    k = rng.randint(0, len(big))
    if kind in ("ones", "square"):
        k = len(big) - rng.randint(0, 1)
    if kind == "square":
        big = [rng.randint(2, 4)] * rng.randint(2, 3)
        k = len(big) - rng.randint(0, 1)
        total = big[0] ** len(big)
    small = [1 if rng.random() < 0.45 else s for s in big[len(big) - k:]]
    if kind == "same":
        small = big[:]
    vals = ["%.10g" % (rng.randint(-10000, 10000) / 100) for _ in range(total)]
    out.append(" ".join(map(str, [len(big)] + big)))
    out.append(" ".join(vals))
    out.append(" ".join(map(str, [len(small)] + small)))
print("\n".join(out))
