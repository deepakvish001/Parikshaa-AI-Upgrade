import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    w = d if full else rng.randint(1, d)
    ways = [h for h in range(1, w + 1) if w % h == 0]
    heads = {"one": 1, "each": w, "full": 4}.get(kind) or rng.choice(ways)
    if kind == "square":
        heads = rng.choice(ways[1:] or [1])
        m = heads
    size = 0.4 if full else 6 if kind == "huge" else 1.2
    put = lambda s: "%.2f" % rng.uniform(-s, s)
    out.append("%d %d %d" % (m, w, heads))
    out += [" ".join(put(size) for _ in range(w)) for _ in range(m)]
    for name in "qkvo":
        for r in range(w):
            if kind == "plain":
                out.append(" ".join("1" if r == c else "0" for c in range(w)))
            else:
                out.append(" ".join(put(size) for _ in range(w)))
print("\n".join(out))
