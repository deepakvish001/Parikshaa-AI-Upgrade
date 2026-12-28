import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]


def row(k, zero):
    w = [0 if rng.random() < zero else rng.randint(5, 60) for _ in range(k)]
    if not sum(w):
        w[rng.randrange(k)] = 1
    v = [x * 10000 // sum(w) for x in w]
    v[max(range(k), key=lambda i: v[i])] += 10000 - sum(v)
    return v


def show(v):
    return " ".join("%.4f" % (x / 10000) for x in v)


def pick(v):
    return rng.choices(range(len(v)), v)[0]


SHAPE = {"long": (3, 2000, 5, 5, 5), "many": (200, 15, 10, 5, 5), "uneven": (60, 0, 5, 3, 4), "few": (1, 1500, 20, 2, 2)}
out = [str(t)]
for _ in range(t):
    if kind in SHAPE:
        k, n, rounds, S, M = SHAPE[kind]
    else:
        k, n, rounds, S, M = rng.randint(1, 4), 0, rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
    zero = {"zero": 0.4, "idle": 0.0}.get(kind, 0.0)
    a, b, c = row(S, zero), [row(S, zero) for _ in range(S)], [row(M, zero) for _ in range(S)]
    if kind == "idle" and S > 1:
        a = row(S - 1, 0) + [0]
        b = [row(S - 1, 0) + [0] for _ in range(S - 1)] + [b[-1]]
    out.append("%d %d %d %d" % (S, M, k, rounds))
    out += [show(r) for r in [a] + b + c]
    for s in range(k):
        m = n or (rng.choice([1, 1, 2, 3, 250]) if kind == "uneven" else rng.randint(1, 5))
        if kind == "uneven" and s > 40:
            m = min(m, 3)
        z, song = pick(a), []
        for i in range(m):
            if i:
                z = pick(b[z])
            song.append(-1 if rng.random() < {"lost": 0.6}.get(kind, 0.1) else pick(c[z]))
        if kind == "uneven":
            song = song[:max(1, min(m, 90))]
        out.append(" ".join(map(str, [len(song)] + song)))
print("\n".join(out))
