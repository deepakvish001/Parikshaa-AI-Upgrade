import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]


def freshness(cols):
    done, worst = [], 1.0
    for c in cols:
        size = sum(v * v for v in c) ** 0.5
        if size == 0:
            return 0.0
        w = c[:]
        for _ in range(2):
            for q in done:
                f = sum(a * b for a, b in zip(w, q))
                w = [a - f * b for a, b in zip(w, q)]
        rest = sum(v * v for v in w) ** 0.5
        worst = min(worst, rest / size)
        if worst < 1e-12:
            return 0.0
        done.append([v / rest for v in w])
    return worst


def make():
    big = kind == "full"
    q = n if big else rng.randint(2 if kind in ("close", "chain") else 1, n)
    p = m if big else q if kind == "square" else rng.randint(min(m, q + 1), m)
    if kind in ("close", "full", "chain"):
        cols = [[round(rng.choice([-1, 1]) * rng.uniform(100, 990), 2) for _ in range(p)]]
        for j in range(1, q):
            if kind == "chain" or j == 1 or rng.random() < 0.4:
                src = cols[-1] if kind == "chain" else cols[0]
                cols.append([round(v + rng.uniform(-0.002, 0.002), 5) for v in src])
            else:
                cols.append([round(rng.uniform(-990, 990), 2) for _ in range(p)])
        w = [rng.randint(1, 9) * rng.choice([-1, 1]) for _ in range(q)]
        y = [round(sum(cols[j][i] * w[j] for j in range(q)) + rng.uniform(-0.01, 0.01), 5) for i in range(p)]
        low = 3e-7
    else:
        cols = [[rng.randint(-9, 9) for _ in range(p)] for _ in range(q)]
        if kind == "ones":
            cols[0] = [1] * p
        y = [rng.randint(-30, 30) for _ in range(p)]
        low = 0.02
    if freshness([[float(v) for v in c] for c in cols]) < low:
        return None
    return ["%d %d" % (p, q)] + [" ".join(str(c[i]) for c in cols) + " " + str(y[i]) for i in range(p)]


out = [str(t)]
for _ in range(t):
    case = None
    for _ in range(80):
        case = make()
        if case:
            break
    out += case or ["1 1", "2 6"]
print("\n".join(out))
