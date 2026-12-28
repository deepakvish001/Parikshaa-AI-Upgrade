import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, p, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def num(big):
    if kind == "digit":
        return str(rng.randint(-9, 9))
    if big:
        return "%.1f" % rng.uniform(-99, 99)
    return rng.choice(["0", "1", "-1", "%d" % rng.randint(-20, 1000), "%.2f" % rng.uniform(-1000, 1000)])


for _ in range(t):
    full = kind in ("full", "digit")
    a, b = (p, q) if full else (rng.randint(1, p), rng.randint(1, q))
    if kind == "square":
        b = a
    for i, (r, c) in enumerate(((a, b), (b, a))):
        if i == 0:
            out.append("%d %d" % (a, b))
        out += [" ".join(num(full) for _ in range(c)) for _ in range(r)]
print("\n".join(out))
