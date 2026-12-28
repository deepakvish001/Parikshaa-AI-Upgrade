import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "deep")
    p = m if fixed else rng.randint(1, m)
    q = n if fixed else rng.randint(1, n)
    k = rng.choice(["one", "none", "many"]) if kind in ("mix", "full", "deep") else kind
    big = 9 if fixed else rng.choice([1, 3, 6])
    if k == "one":
        p = max(p, q)
    rank = min(p, q)
    if k == "many" or k == "none" and rng.random() < 0.5:
        rank = max(1, min(p, q - 1) - rng.randint(0, 1 if not fixed else 5))
    base = [[rng.randint(-big, big) for _ in range(q)] for _ in range(rank)]
    rows = [list(r) for r in base]
    while len(rows) < p:
        a, b = rng.choice(base), rng.choice(base)
        u, v = rng.choice([(1, 1), (1, -1), (2, 1), (1, 0), (0, 0), (-1, 2)])
        rows.append([u * x + v * y for x, y in zip(a, b)])
    x = [rng.randint(-9, 9) for _ in range(q)]
    b = [sum(r[j] * x[j] for j in range(q)) for r in rows]
    if k == "one" and p == q and not fixed:
        b = [rng.randint(-20, 20) for _ in range(p)]
    if k == "none":
        b[rng.randrange(p)] += rng.choice([-1, 1]) * rng.randint(1, 5)
    order = perm(p)
    out += ["%d %d" % (p, q)] + [" ".join(map(str, rows[i - 1] + [b[i - 1]])) for i in order]
print("\n".join(out))
