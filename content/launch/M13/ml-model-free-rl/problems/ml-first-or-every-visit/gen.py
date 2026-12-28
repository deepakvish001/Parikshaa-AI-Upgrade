import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, S, E, n, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("long", "many")
    s = S if full else rng.randint(1, S)
    e = E if full else rng.randint(1, E)
    gamma = rng.choice([0.99, 0.999]) if kind == "long" else rng.choice([0, 0.5, 0.75, 0.9, 1])
    out.append("%d %d %s" % (s, e, gamma))
    for _ in range(e):
        m = n if full else rng.randint(1, n)
        if kind == "stay":
            walk = [rng.randrange(s)]
            while len(walk) < m:
                walk.append(walk[-1] if rng.random() < 0.6 else rng.randrange(s))
        elif kind == "rare":
            walk = [0 if rng.random() < 0.8 else rng.randrange(s) for _ in range(m)]
        else:
            walk = [rng.randrange(s) for _ in range(m)]
        lo = 1 if kind in ("rare", "long") else -100
        out += [str(m), " ".join(map(str, walk)), " ".join(str(rng.randint(lo, 100)) for _ in range(m))]
print("\n".join(out))
