import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, b, T, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(c)]
for _ in range(c):
    full = kind == "full"
    n = b if full else rng.randint(1, b)
    w = T if full else rng.randint(1, T)
    gamma = rng.choice([0, 0.5, 0.9, 0.95, 0.99, 1])
    if full:
        gamma = 0.99
    if kind == "short":
        lengths = [rng.randint(1, max(1, w // 3)) for _ in range(n)]
    elif kind == "equal":
        lengths = [rng.randint(1, w)] * n
    else:
        lengths = [rng.randint(1, w) for _ in range(n)]
    out += ["%d %d %g" % (n, w, gamma), " ".join(map(str, lengths))]
    for size in lengths:
        junk = rng.choice([100, -100, 7, 0.5])
        out.append(" ".join("%g" % (round(rng.uniform(-9, 9), 1) if t < size else junk) for t in range(w)))
    for size in lengths:
        out.append(" ".join("%g" % -round(rng.uniform(0, 4), 2) for t in range(w)))
print("\n".join(out))
