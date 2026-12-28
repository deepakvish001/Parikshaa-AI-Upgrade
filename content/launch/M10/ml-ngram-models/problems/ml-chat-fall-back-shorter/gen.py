import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, H, V, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    h = H if kind == "full" else rng.randint(1, H)
    v = V if kind == "full" else rng.randint(1, V)
    top = 1000000 if kind == "big" else rng.choice([1, 3, 20])
    u = [rng.randint(0, top) if kind == "zeros" else rng.randint(1, top) for _ in range(v)]
    if kind == "zeros":
        u = [x if rng.random() < 0.5 else 0 for x in u]
    if sum(u) == 0:
        u[rng.randrange(v)] = 1
    d = rng.randint(100, 9900) / 10000
    out += ["%d %d %d %.4f" % (h, v, q, d), " ".join(map(str, u))]
    empty = []
    for a in range(h):
        mood = rng.random()
        share = 0.0 if mood < 0.15 else 1.0 if mood < 0.35 else 0.05 if kind == "full" else 0.4
        row = [rng.randint(1, top) if rng.random() < share else 0 for _ in range(v)]
        if kind == "zeros" and mood > 0.6:
            row = [rng.randint(1, top) if x else 0 for x in u]
        out.append(" ".join(map(str, row)))
    for _ in range(q):
        out.append("%d %d" % (rng.randrange(h), rng.randrange(v)))
print("\n".join(out))
