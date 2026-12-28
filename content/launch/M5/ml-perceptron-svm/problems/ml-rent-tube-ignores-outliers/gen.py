import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, q, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    c = d if full else rng.randint(1, d)
    a = n if full else rng.randint(8 * (c + 1), max(n, 8 * (c + 1)))
    m = q if full else rng.randint(1, q)
    tube = rng.choice([0.2, 0.3, 0.4, 0.5])
    tops = [rng.choice([5, 20, 100, 2000]) for _ in range(c)]
    if kind == "scales":
        tops = [2000 if j % 2 == 0 else 5 for j in range(c)]
    pull = [rng.uniform(4, 25) * rng.choice([1, 1, 1, -0.3]) / c for _ in range(c)]
    base = rng.uniform(12, 20)
    if kind == "cheapflats":
        # rents spread widely, so a cheap flat typed three times too high still looks like a dear one
        pull = [rng.uniform(70, 110) / c for _ in range(c)]
    out.append("%d %d %d %s" % (a, c, m, tube))

    def flat():
        return [round(rng.uniform(0, top), 1) for top in tops]

    rows, sizes = [], []
    for _ in range(a):
        x = flat()
        fair = base + sum(p * v / top for p, v, top in zip(pull, x, tops))
        rows.append([x, max(1.0, fair + rng.gauss(0, tube * 0.8))])
        sizes.append(fair)
    many = a // 10
    if kind == "few":
        many = min(many, 1 + a // 40)
    if kind == "clean":
        many = 0
    bad = rng.sample(range(a), many)
    if kind == "bigflats":
        bad = sorted(range(a), key=lambda i: -sizes[i])[:2 * many]
        bad = rng.sample(bad, many)
    if kind == "cheapflats":
        bad = rng.sample(sorted(range(a), key=lambda i: sizes[i])[:2 * many], many)
    for k, i in enumerate(bad):
        if kind in ("year", "few"):
            times = 12
        elif kind == "lost":
            times = 0.1
        elif kind in ("hide", "cheapflats"):
            times = 12 if k % (3 if kind == "hide" else 8) == 0 else 3
        else:
            times = rng.choice([12, 3, 3, 0.1])
        rows[i][1] *= times
    for x, r in rows:
        out.append(" ".join(map(str, x)) + " %.2f" % r)
    for _ in range(m):
        out.append(" ".join(map(str, flat())))
print("\n".join(out))
