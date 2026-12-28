import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, most, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "path")
    n = top if big else rng.randint(1, top)
    m = most if big else rng.randint(1, most)
    gamma = rng.choice([1.0, 1.0, 0.99, 0.95, 0.9])
    if kind == "path":
        gamma = rng.choice([0.97, 0.98, 1.0])
    name = list(range(n))
    rng.shuffle(name)
    parts = rng.randint(1, min(n, 4)) if kind == "groups" else 1
    pairs = []
    if kind == "loop":
        n = max(n, 2)
        name = list(range(n))
        rng.shuffle(name)
        gamma = rng.choice([0.9, 0.95, 0.99])
        pairs = [(name[i], name[(i + 1) % n]) for i in range(n)]
    elif kind == "path":
        pairs = [(name[i], name[i + 1]) if i % 7 else (name[i + 1], name[i]) for i in range(n - 1)]
        pairs += [(name[i], name[i + 2]) for i in range(0, n - 2, 9)]
    else:
        while len(pairs) < m:
            i = rng.randrange(n)
            j = rng.choice([x for x in range(n) if x % parts == i % parts]) if n <= 80 else 0
            pairs.append((name[i], name[j]))
            if rng.random() < 0.1:
                pairs.append(pairs[rng.randrange(len(pairs))])
    phi = [rng.randint(-50, 50) for _ in range(n)]
    f = [round(gamma * phi[v] - phi[u], 2) for u, v in pairs]
    if kind == "loop":
        f = [float(rng.randint(-9, 9)) for _ in pairs]
    lie = {"full": 0.5, "path": 0.5, "loop": 0.0}.get(kind, 0.4)
    if rng.random() < lie:
        i = rng.randrange(len(f))
        f[i] = round(f[i] + rng.choice([-1, 1]) * rng.randint(2, 9), 2)
    out.append("%d %d %.2f" % (n, len(pairs), gamma))
    out += ["%d %d %.2f" % (u, v, x + 0.0) for (u, v), x in zip(pairs, f)]
print("\n".join(out))
