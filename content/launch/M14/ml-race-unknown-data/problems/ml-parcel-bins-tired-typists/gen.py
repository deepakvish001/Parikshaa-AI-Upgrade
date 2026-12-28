import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math


def make_case(seed, kind, n, q, d):
    r = random.Random(seed)
    gap = 9.0 if kind == 0 else 3.8
    while True:
        mid = [[r.gauss(0, gap * 0.6) for _ in range(d)] for _ in range(3)]
        far = [math.sqrt(sum((x - y) ** 2 for x, y in zip(mid[a], mid[b]))) for a, b in ((0, 1), (0, 2), (1, 2))]
        if min(far) >= gap and max(far) <= gap * 1.5:
            break
    size = [r.uniform(20, 60) for _ in range(d)]
    if kind == 2:
        size = [r.choice([4, 30, 300]) * r.uniform(1, 2) for _ in range(d)]
    lean = [[(1.0 if i == j else (r.uniform(-0.9, 0.9) if kind == 3 and j < i else 0.0)) for j in range(d)] for i in range(d)]
    zero = [r.randint(300, 3000) for _ in range(d)]

    def parcel(c):
        z = [mid[c][j] + r.gauss(0, 1) for j in range(d)]
        return [int(round(zero[i] + size[i] * sum(lean[i][j] * z[j] for j in range(i + 1)))) for i in range(d)]

    a, b, c = r.sample(range(3), 3)
    wrong = {a: r.uniform(0.12, 0.18), b: r.uniform(0.18, 0.22), c: r.uniform(0.60, 0.63)}
    truth = [i % 3 for i in range(n)]
    typed = []
    for k in range(3):
        m = truth.count(k)
        bad = int(round(wrong[k] * m))
        for i in range(m):
            if i >= bad:
                typed.append((k, k))
            elif k == c:
                typed.append((k, b))
            else:
                typed.append((k, [x for x in range(3) if x != k][i % 2]))
    r.shuffle(typed)
    rows = [parcel(k) + [t] for k, t in typed]
    hidden = [r.randrange(3) for _ in range(q)]
    rows += [parcel(k) for k in hidden]
    return [" ".join(map(str, x)) for x in rows], hidden


seed, t, n, q, d, kind = A
print(t)
for _ in range(t):
    k = rng.randint(1, 3) if kind == 9 else kind
    ticket = (rng.randint(1, 10 ** 9), k, n, q, d)
    print(*ticket)
    print("\n".join(make_case(*ticket)[0]))
