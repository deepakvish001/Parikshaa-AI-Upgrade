import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "chain", "even")
    inner = size if full else rng.randint(0, size)
    left, right, leaves = [-1], [-1], [0]
    for _ in range(inner):
        i = len(leaves) - 1 if kind in ("chain", "vine") else 0 if kind == "even" else rng.randrange(len(leaves))
        v = leaves.pop(i)
        left[v], right[v] = len(left), len(left) + 1
        left += [-1, -1]
        right += [-1, -1]
        leaves += [left[v], right[v]]
    k = len(left)
    cost = [0] * k
    top = max(1, 900000 // (3 * k)) if full else rng.choice([0, 1, 3, 40])
    for v in range(k - 1, -1, -1):
        if left[v] < 0:
            cost[v] = rng.randint(0, top)
        else:
            more = rng.randint(0, 2 * top)
            if kind == "level":
                more = 6 * rng.choice([1, 1, 2])
            cost[v] = cost[left[v]] + cost[right[v]] + more
    name = [0] + rng.sample(range(1, k), k - 1)
    rows = [None] * k
    for v in range(k):
        l, r = (name[left[v]], name[right[v]]) if left[v] >= 0 else (-1, -1)
        if l >= 0 and rng.random() < 0.5:
            l, r = r, l
        rows[name[v]] = "%d %d %d" % (l, r, cost[v])
    m = q if full else rng.randint(1, q)
    high = 3 * top + 3 if kind != "level" else 14
    asked = [rng.choice(["%d" % rng.randint(0, high), "%.1f" % (rng.randint(0, 2 * high) / 2), "%.2f" % rng.uniform(0, high)]) for _ in range(m)]
    out += ["%d %d" % (k, m)] + rows + [" ".join(asked)]
print("\n".join(out))
