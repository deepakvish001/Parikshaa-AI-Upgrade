import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, m, kind = A
def q(top):
    return "%.2f" % (rng.randint(-4 * top, 4 * top) / 4)
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    a = n if full else rng.randint(1, n)
    k = d if full else rng.randint(1, d)
    c = m if full else rng.randint(1, m)
    lam = 0 if kind == "nolam" else rng.randint(0, 20000) / 10000
    corner = rng.choice([0, 1, 0.5, 0.25, rng.randint(0, 10000) / 10000])
    wide = full or kind == "wide"
    out.append("%d %d %d %s %s" % (a, k, c, lam, corner))
    for _ in range(a):
        x = [q(100 if wide else 2) for _ in range(k)]
        if kind == "corner":
            x = [rng.choice(["-1", "0", "1"]) for _ in range(k)]
        out.append(" ".join(x + [rng.choice(["1", "-1"])]))
    for _ in range(c):
        w = [q(10 if wide else 1) for _ in range(k + 1)]
        if kind == "corner":
            w = [rng.choice(["-1", "0", "1", "0.5"]) for _ in range(k + 1)]
        if kind == "zero":
            w = ["0"] * (k + 1)
        out.append(" ".join(w))
print("\n".join(out))
