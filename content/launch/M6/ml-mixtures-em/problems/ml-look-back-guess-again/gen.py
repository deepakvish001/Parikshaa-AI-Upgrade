import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]


def row(k):
    if kind == "sharp":
        v = [10] * k
        v[rng.randrange(k)] += 10000 - 10 * k
        return v
    w = [rng.randint(1, 60) for _ in range(k)]
    v = [max(10, x * 10000 // sum(w)) for x in w]
    v[max(range(k), key=lambda i: v[i])] += 10000 - sum(v)
    return v


def show(v):
    return " ".join("%.4f" % (x / 10000) for x in v)


def pick(v):
    return rng.choices(range(len(v)), v)[0]


out = [str(t)]
for _ in range(t):
    big = n > 100
    S, M = (6, 6) if kind == "full" else (rng.randint(2, 6), rng.randint(2, 6)) if big else (rng.randint(1, 3), rng.randint(1, 4))
    m = n if big else rng.randint(1, n)
    q = 50 if big else rng.randint(1, 4)
    a, b, c = row(S), [row(S) for _ in range(S)], [row(M) for _ in range(S)]
    share = {"seen": 0.5, "blind": 0.0, "all": 1.0}.get(kind, 0.1)
    z, sold, seen = pick(a), [], []
    for i in range(m):
        if i:
            z = pick(b[z])
        sold.append(pick(c[z]) if kind != "odd" else rng.randrange(M))
        seen.append((z if kind != "odd" else rng.randrange(S)) if rng.random() < share else -1)
    out.append("%d %d %d %d" % (S, M, m, q))
    out += [show(r) for r in [a] + b + c]
    out += [" ".join(map(str, sold)), " ".join(map(str, seen)), " ".join(str(rng.randrange(m)) for _ in range(q))]
print("\n".join(out))
