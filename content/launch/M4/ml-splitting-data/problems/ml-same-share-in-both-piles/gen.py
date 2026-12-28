import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(2, n)
    names = [rng.randint(0, 9) for _ in range(c)] if kind == "near" else [rng.randint(0, 1000000000) for _ in range(c)]
    if kind == "even":
        m = max(2, m // c * c)
        names = sorted(set(names))
        labels = [names[i % len(names)] for i in range(m)]
        rng.shuffle(labels)
    elif kind == "rare":
        labels = [names[0] if rng.random() < 0.85 else rng.choice(names) for _ in range(m)]
    elif kind == "alone":
        labels = rng.sample(range(1000000000), m)
    else:
        labels = [rng.choice(names) for _ in range(m)]
    top = 3 if kind in ("near", "even") else 1000000000
    keys = [rng.randint(0, top) for _ in range(m)]
    out += ["%d %d" % (m, rng.randint(1, m - 1)), " ".join(map(str, labels)), " ".join(map(str, keys))]
print("\n".join(out))
