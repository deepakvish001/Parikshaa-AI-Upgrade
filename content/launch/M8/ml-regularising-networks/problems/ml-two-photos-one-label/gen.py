import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    r = n if full else rng.randint(1, n)
    f = d if full else rng.randint(1, d)
    c = k if full else rng.randint(2, k)
    if kind == "square":
        r = f = rng.randint(2, min(n, d))
    big = kind in ("big", "full", "square")
    px = 10000 if big else 200
    pw = 10000 if big else 100
    order = list(range(r))
    rng.shuffle(order)
    if kind == "ring":
        order = [(i + 1) % r for i in range(r)]
    if kind == "self":
        order = list(range(r))
    ends = kind == "ends"
    out.append("%d %d %d" % (r, f, c))
    for _ in range(r):
        out.append(" ".join("%.2f" % (rng.randint(-px, px) / 100) for _ in range(f)))
    same = kind == "onelabel"
    first = rng.randint(0, c - 1)
    out.append(" ".join(str(first if same else rng.randint(0, c - 1)) for _ in range(r)))
    out.append(" ".join(map(str, order)))
    out.append(" ".join("%.4f" % (rng.choice([0, 0.5, 1]) if ends else rng.randint(0, 10000) / 10000) for _ in range(r)))
    for _ in range(f):
        out.append(" ".join("%.2f" % (rng.randint(-pw, pw) / 100) for _ in range(c)))
    out.append(" ".join("%.2f" % (rng.randint(-300, 300) / 100) for _ in range(c)))
print("\n".join(out))
