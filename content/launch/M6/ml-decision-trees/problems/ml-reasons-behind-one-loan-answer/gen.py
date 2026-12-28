import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "deep")
    dd = d if full else rng.randint(1, d)
    splits = (m - 1) // 2 if full else rng.randint(0, (m - 1) // 2)
    top, step = (100000, 1) if full else (rng.choice([300, 600]), 50)
    num = lambda: rng.randint(-top // step, top // step) * step / 100
    x = [num() for _ in range(dd)]
    nodes = [[-1, 0, -1, -1]]
    leaves = [0]
    here = 0
    for s in range(splits):
        i = here if kind in ("deep", "chain") or rng.random() < 0.5 else rng.choice(leaves)
        leaves.remove(i) if not full else None
        f = rng.randrange(dd)
        limit = num()
        a = len(nodes)
        nodes += [[-1, 0, -1, -1], [-1, 0, -1, -1]]
        nodes[i] = [f, limit, a, a + 1]
        if i == here:
            here = a if x[f] <= limit else a + 1
        if full:
            leaves = [here, a, a + 1]
        else:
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
    out.append("%d %d" % (dd, len(nodes)))
    out += rows
    out.append(" ".join("%.2f" % v for v in x))
print("\n".join(out))
