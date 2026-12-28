import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def rounded(z, u, rule):
    if rule == 2:
        return (z + 100 * u - 1) // (100 * u) * u
    if rule == 3:
        return max(u, z // (100 * u) * u)
    v = max(u, (z + 50 * u) // (100 * u) * u)
    return v + u if rule == 1 and 1000 * v < 9 * z else v


def deep(z, rule):
    return (z + 99) // 100 if rule == 0 else max(1, (z + 50) // 100 if rule == 1 else z // 100)


def cost(net, w, d, side, wr, dr):
    c0, ch, classes, u, stages = net
    have = rounded(w * c0, u, wr)
    side = (side + 1) // 2
    params, work = 29 * have, 27 * have * side ** 2
    for k, s, e, c, r in stages:
        q = rounded(w * c, u, wr)
        for i in range(deep(d * r, dr)):
            h = e * have
            if e > 1:
                params, work = params + have * h + 2 * h, work + have * h * side ** 2
            if i == 0:
                side = (side + s - 1) // s
            params += k * k * h + 2 * h + h * q + 2 * q
            work += (k * k * h + h * q) * side ** 2
            have = q
    head = rounded(w * ch, u, wr)
    return params + have * head + 2 * head + head * classes + classes, work + have * head * side ** 2 + head * classes


def fits(net, table):
    return [(a, b) for a in range(4) for b in range(3) if all(cost(net, w, d, R, a, b) == (p, f) for w, d, R, p, f in table)]


def case(net, pair, rows, asked):
    table = [tuple(x) + cost(net, *x, *pair) for x in rows]
    if fits(net, table) != [pair]:
        return None
    c0, ch, classes, u, stages = net
    out = ["%d %d %d %d %d" % (len(stages), c0, ch, classes, u)]
    for group in (stages, None, table, None, asked):
        out += [" ".join(map(str, x)) for x in group] if group else []
        if group is stages:
            out.append(str(len(table)))
        if group is table:
            out.append(str(len(asked)))
    return out, table


kind = A[1]
out = []
if kind == "hand":
    parts = [[int(v) for v in str(w).split(",")] for w in A[2:]]
    head, cut = parts[0], parts[1]
    stages, rows, asked = parts[2:2 + cut[0]], parts[2 + cut[0]:2 + cut[0] + cut[1]], parts[2 + cut[0] + cut[1]:]
    got = case((head[0], head[1], head[2], head[3], stages), (head[4], head[5]), rows, asked)
    if got is None:
        raise SystemExit("this table does not decide")
    out.append(got[0])
else:
    t, nmax = A[2], A[3]
    while len(out) < t:
        n = nmax if kind == "full" else rng.randint(1, nmax)
        u = rng.choice([4, 8, 8, 16])
        small = kind in ("small", "guard")
        chans = [8, 12, 16, 20, 24, 32, 40] if small else [16, 24, 32, 40, 64, 80, 96, 112, 160, 192, 320, 400]
        net = (rng.choice(chans), rng.choice(chans) * rng.choice([1, 4, 5]), rng.randint(1, 1000 if kind == "full" else 20), u, [])
        for _ in range(n):
            net[4].append((rng.choice([3, 5, 7]), rng.choice([1, 2]), rng.choice([1, 1, 2, 4, 6] if small else [1, 3, 6]), rng.choice(chans), rng.randint(1, 10 if kind in ("full", "float") else 4)))
        factors = {"float": [110, 120, 140, 160, 220, 290], "guard": [25, 30, 35, 40, 55, 70], "full": [100, 110, 120, 140, 180, 200, 310, 400]}.get(kind, [25, 50, 75, 90, 100, 110, 125, 130, 150, 175, 200, 250])

        def draw():
            side = rng.randint(200, 1000) if kind == "full" else rng.randint(16, 70)
            return (rng.choice(factors), rng.choice([100, 110, 120, 140, 180, 220, 310] if kind == "float" else factors), side)
        rows = [draw() for _ in range(8 if kind == "full" else rng.randint(1, 4))]
        if kind in ("later", "full"):
            rows[0] = (100, 100, rows[0][2])
        got = case(net, (len(out) % 4, len(out) // 4 % 3) if kind != "guard" else (rng.randint(0, 1), rng.randint(0, 2)), rows, [draw() for _ in range(8 if kind == "full" else rng.randint(1, 3))])
        if got and (kind != "later" or len(fits(net, got[1][:1])) > 1):
            out.append(got[0])
print("\n".join([str(len(out))] + [row for c in out for row in c]))
