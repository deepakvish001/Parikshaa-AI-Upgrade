import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def make_case(seed, kind, n, d, m):
    r = random.Random(seed)
    f = 1 if kind == 1 else 3
    noise = 0.05 if kind == 1 else 0.35
    weak = 0 if kind == 1 else n - 3
    strong = [1.0, 0.9, 0.8][:f] + [0.15] * weak
    side = [[r.gauss(0, 1) for _ in range(d)] for _ in strong]
    pull = [r.choice([-1, 1]) * r.uniform(0.9, 1.1) for _ in range(f)]
    unit = [10 ** r.uniform(-1, 2) for _ in range(d)] if kind == 3 else [1.0] * d
    base = [r.uniform(2, 8) for _ in range(d)]
    dead = set(r.sample(range(d), d // 5)) if kind == 2 else set()
    mid, span = r.uniform(8, 18), r.uniform(1, 3)
    rows, sweet = [], []
    for _ in range(n + m):
        z = [r.gauss(0, 1) for _ in strong]
        x = []
        for j in range(d):
            v = sum(strong[a] * z[a] * side[a][j] for a in range(len(strong))) + r.gauss(0, 0.02)
            x.append("%.3f" % (unit[j] * (base[j] + (0 if j in dead else v))))
        rows.append(x)
        sweet.append("%.3f" % (mid + span * (sum(pull[a] * z[a] for a in range(f)) + r.gauss(0, noise))))
    lines = [" ".join(rows[i] + [sweet[i]]) for i in range(n)]
    lines += [" ".join(rows[i]) for i in range(n, n + m)]
    return lines, [float(v) for v in sweet[n:]]


seed, t, kind, n, d, m = A[:6]
print(t)
for _ in range(t):
    k = rng.choice([0, 2, 3]) if kind == 9 else kind
    ticket = (rng.randint(1, 10 ** 9), k, n, d, m)
    print(*ticket)
    print("\n".join(make_case(*ticket)[0]))
