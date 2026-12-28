import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    steps = T if full or kind == "short" else rng.randint(2, T)
    wide = m if full or kind == "wide" else rng.randint(1, m)
    lr = rng.uniform(0.02, 0.4)
    mu = 0.0 if kind == "plain" else rng.choice([0.3, 0.5, 0.8, 0.9])
    places = 6 if full else rng.choice([1, 2, 3])
    w = [rng.uniform(-3, 3) for _ in range(wide)]
    v = [0.0] * wide
    aim = [rng.uniform(-3, 3) for _ in range(wide)]
    bend = [rng.uniform(0.2, 1.0) for _ in range(wide)]
    still = [rng.choice([-1, 1]) * rng.uniform(0.5, 1) for _ in range(wide)]
    W, G = [["%.*f" % (places, z) for z in w]], []
    for s in range(steps):
        if kind == "steady":
            g = [z / (1 + 0.02 * steps) for z in still]
        else:
            g = [b * (a - c) + rng.gauss(0, 1.0) for a, b, c in zip(w, bend, aim)]
        if s == 0:
            g = [z + (1 if z >= 0 else -1) for z in g]
            if places == 1:
                lr = max(lr, 0.2)
        g = [round(z, 6 if not full else 4) for z in g]
        v = [mu * a + b for a, b in zip(v, g)]
        w = [a - lr * b for a, b in zip(w, v)]
        W.append(["%.*f" % (places, z) for z in w])
        G.append([("%.4f" if full else "%.8f") % z for z in g])
    if W[0] == W[1]:
        W[1][0] = "%.*f" % (places, float(W[0][0]) + 0.1)
    out.append("%d %d" % (steps, wide))
    out += [" ".join(r) for r in W + G]
print("\n".join(out))
