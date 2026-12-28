import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, R, C, n, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    a = R if full else rng.randint(1, R)
    b = C if full else rng.randint(1, C)
    m = n if full else rng.randint(1, n)
    alpha = 0.1 if kind == "path" else rng.choice([0.05, 0.1]) if full else rng.choice([0.1, 0.25, 0.5, 1])
    gamma = 0 if kind == "path" else rng.choice([0.9, 0.95]) if full else rng.choice([0, 0.5, 0.9, 0.99])
    eps = rng.choice([0, 0.1, 0.3, 0.6]) if kind != "try" else rng.choice([0.8, 1])
    out += ["%d %d %d" % (a, b, m), "%s %s %s" % (alpha, gamma, eps)]
    cards = []
    for _ in range(a):
        row = [c for c in range(b) if rng.random() < (0.5 if kind == "loss" else 0.8)] or [rng.randrange(b)]
        cards.append(row)
        out.append(" ".join("1" if c in row else "0" for c in range(b)))
    rows = []
    if kind == "path":
        for s in range(a):
            k = rng.randint(1, 5)
            for c in cards[s]:
                rows += [(s, c, 19 * k)] if rng.random() < 0.5 else [(s, c, 10 * k)] * 2
        rng.shuffle(rows)
    here = rng.randrange(a)
    while len(rows) < m:
        rows.append(None)
    for row in rows[:m]:
        z = -1 if rng.random() < 0.15 else rng.randrange(a)
        if row is None:
            if kind == "path":
                row = (0, cards[0][0], 0)
            elif kind == "loss":
                row = (here, rng.choice(cards[here]), -rng.randint(1, 100))
            else:
                row = (here, rng.choice(cards[here]), rng.randint(-100, 100) if rng.random() < 0.7 else 5)
        out.append("%d %d %d %d" % (row + (z,)))
        here = z if z >= 0 else rng.randrange(a)
print("\n".join(out))
