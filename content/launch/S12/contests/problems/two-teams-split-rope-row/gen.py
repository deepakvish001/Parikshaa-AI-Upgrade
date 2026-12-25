import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
label = list(range(1, n + 1))
rng.shuffle(label)

def tree(shape):
    out = []
    for i in range(1, n):
        p = i - 1 if shape == "path" else 0 if shape == "star" else rng.randrange(i)
        out.append((label[i], label[p]))
    rng.shuffle(out)
    return out

def noise(k):
    return [(rng.randint(1, n), rng.randint(1, n)) for _ in range(k)]

if kind == "random":
    ropes = noise(m)
elif kind in ("trees", "path", "star"):
    # copies of a spanning tree one after another, each in its own order
    base = tree("random" if kind == "trees" else kind)
    ropes = []
    while len(ropes) < m:
        rng.shuffle(base)
        ropes += base
    ropes = ropes[:m]
elif kind == "cycle":
    ring = [(label[i], label[(i + 1) % n]) for i in range(n)]
    ropes = [ring[i % n] for i in range(m)]
elif kind == "twotrees":
    ropes = (tree("random") + noise(max(0, m - 2 * (n - 1))) + tree("random"))[:m]
elif kind == "bridge":
    # one house hangs on a single rope, so no block can work
    last = label[-1]
    ropes = [(label[0], last)]
    others = label[:-1]
    while len(ropes) < m:
        ropes.append((rng.choice(others), rng.choice(others)))
    rng.shuffle(ropes)
elif kind == "twice":
    base = tree("random")
    ropes = [e for e in base for _ in range(2)]
    rng.shuffle(ropes)
    ropes = (ropes + noise(m))[:m]
elif kind == "ends":
    # everything needed sits at the two ends of the row
    a, b = tree("random"), tree("path")
    middle = [(label[0], label[0])] * max(0, m - 2 * (n - 1))
    ropes = (a + middle + b)[:m]
elif kind == "split":
    # each tree is cut between the front and the back of the row
    a, b = tree("random"), tree("random")
    half = (n - 1) // 2
    fill = [(label[0], label[0])] * max(0, m - 2 * (n - 1))
    ropes = (a[:half] + b[:half] + fill + a[half:] + b[half:])[:m]
while len(ropes) < m:
    ropes.append((rng.randint(1, n), rng.randint(1, n)))
print(n, m)
for u, v in ropes:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v)
