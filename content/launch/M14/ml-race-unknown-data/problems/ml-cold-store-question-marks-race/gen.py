import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def make_case(seed, kind, n, d, m):
    r = random.Random(seed)
    unit = [10 ** r.uniform(-1, 3) for _ in range(d)]
    base = [r.uniform(-2, 6) for _ in range(d)]
    clues = min(3, (d + 1) // 3)
    order = list(range(d))
    r.shuffle(order)
    shift, gap = [0.0] * d, [(0.35, 0.35)] * d
    for place, j in enumerate(order):
        if place < clues:
            low, high = (0.03, 0.9) if kind == 1 else (0.15, 0.6)
            gap[j] = (low, high) if r.random() < 0.5 else (high, low)
        elif place < clues + 2:
            shift[j] = r.choice([-1, 1]) * (2.5 if kind == 1 else 1.5)
        if kind == 2 and place == d - 1:
            gap[j] = (1.0, 1.0)
        if kind == 3 and place < clues:
            shift[j] = r.choice([-1, 1]) * 0.6
    one = 0.4 if kind == 4 else 0.5
    rows, labels = [], []
    for i in range(n + m):
        y = i % 2 if i < 4 else int(r.random() < one)
        row = []
        for j in range(d):
            v = unit[j] * (base[j] + shift[j] * (y - 0.5) + r.gauss(0, 1))
            row.append("?" if r.random() < gap[j][y] else "%.3f" % v)
        rows.append(row)
        labels.append(y)
    lines = [" ".join(rows[i] + [str(labels[i])]) for i in range(n)]
    lines += [" ".join(rows[i]) for i in range(n, n + m)]
    return lines, labels[n:]


seed, t, kind, n, d, m = A[:6]
print(t)
for _ in range(t):
    k = rng.choice([0, 2, 3, 4]) if kind == 9 else kind
    ticket = (rng.randint(1, 10 ** 9), k, n, d, m)
    print(*ticket)
    print("\n".join(make_case(*ticket)[0]))
