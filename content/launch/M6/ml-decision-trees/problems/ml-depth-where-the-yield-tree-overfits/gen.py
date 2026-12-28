import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, farms, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "deep")
    inner = size if full else rng.randint(0, size)
    p = 4 if full else rng.randint(1, 6)
    n = farms if full else rng.randint(1, farms)
    m = farms if full else rng.randint(1, farms)
    small = kind == "small"
    pick = (lambda: float(rng.randint(-2, 2))) if small else (lambda: round(rng.uniform(-1000, 1000), 1))
    # grow the shape: open leaves until there are `inner` inner nodes
    left, right, depth = [-1], [-1], [0]
    leaves = [0]
    for _ in range(inner):
        i = len(leaves) - 1 if kind in ("deep", "chain") and rng.random() < 0.97 else rng.randrange(len(leaves))
        if depth[leaves[i]] >= 200:
            i = 0
        at = leaves.pop(i)
        left[at], right[at] = len(left), len(left) + 1
        for _ in range(2):
            left.append(-1)
            right.append(-1)
            depth.append(depth[at] + 1)
        kids = [left[at], right[at]]
        rng.shuffle(kids)
        leaves += kids
    k = len(left)
    name = [0] + rng.sample(range(1, k), k - 1)
    rows = [None] * k
    for i in range(k):
        value = float(rng.randint(0, 3)) if small else round(rng.uniform(0, 100), 2)
        if left[i] < 0:
            rows[name[i]] = "-1 0 -1 -1 %g" % value
        else:
            cut = pick()
            if kind in ("deep", "chain"):
                # most farms go to the deep child
                cut = 990.0 if left[left[i]] >= 0 else -990.0
            rows[name[i]] = "%d %g %d %d %g" % (rng.randrange(p), cut, name[left[i]], name[right[i]], value)
    out.append("%d %d %d %d" % (k, p, n, m))
    out += rows
    for _ in range(n + m):
        y = float(rng.randint(0, 3)) if small else round(rng.uniform(0, 100), 2)
        out.append(" ".join("%g" % pick() for _ in range(p)) + " %g" % y)
print("\n".join(out))
