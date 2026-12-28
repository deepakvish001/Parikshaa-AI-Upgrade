import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "deep")
    nn = n if full else rng.randint(1, n)
    dd = d if full else rng.randint(1, d)
    splits = (m - 1) // 2 if full else rng.randint(0, (m - 1) // 2)
    top = 100000 if full else rng.choice([300, 500])
    step = 1 if full else 50
    num = lambda: rng.randint(-top // step, top // step) * step / 100
    nodes = [[-1, 0, -1, -1]]
    leaves = [0]
    for s in range(splits):
        at = len(leaves) - 1 if kind in ("deep", "chain") else rng.randrange(len(leaves))
        i = leaves.pop(at)
        limit = num()
        f = rng.randrange(dd)
        if kind == "deep":
            limit, f = round(-1000 + 2000 * s / splits, 2), 0
        a = len(nodes)
        nodes.append([-1, 0, -1, -1])
        nodes.append([-1, 0, -1, -1])
        nodes[i] = [f, limit, a, a + 1]
        leaves += [a, a + 1]
    name = list(range(1, len(nodes)))
    rng.shuffle(name)
    name = [0] + name
    rows = [None] * len(nodes)
    for i, (f, limit, a, b) in enumerate(nodes):
        if a == -1:
            rows[name[i]] = "-1 0 -1 -1 %.2f" % (rng.randint(-100000, 100000) / 100)
        else:
            rows[name[i]] = "%d %.2f %d %d 0" % (f, limit, name[a], name[b])
    out.append("%d %d %d" % (nn, dd, len(nodes)))
    out += rows
    out += [" ".join("%.2f" % num() for _ in range(dd)) for _ in range(nn)]
print("\n".join(out))
