import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def edges(n, m, connected=False, directed=False):
    # m different edges on nodes 1..n, no self loops
    seen, out = set(), []
    if connected:
        p = list(range(1, n + 1))
        rng.shuffle(p)
        for i in range(1, n):
            u, v = p[i], p[rng.randint(0, i - 1)]
            seen.add((u, v) if directed else (min(u, v), max(u, v)))
            out.append((u, v))
    top = n * (n - 1) if directed else n * (n - 1) // 2
    m = min(m, top)
    while len(out) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        key = (u, v) if directed else (min(u, v), max(u, v))
        if u == v or key in seen:
            continue
        seen.add(key)
        out.append((u, v))
    rng.shuffle(out)
    return out


n, m, k, shape, owners = A[1], A[2], A[3], A[4], A[5]
pairs = []
if shape == "random":
    pairs = [tuple(e) for e in edges(n, m, False, False)]
elif shape == "full":
    side = 2
    while side < n and side * (side + 1) // 2 <= m:
        side += 1
    names = rng.sample(range(1, n + 1), side)
    pairs = [(names[i], names[j]) for i in range(side) for j in range(i)]
elif shape.startswith("hubs"):
    hubs = int(shape[4:])
    pairs = [(h, i) for i in range(hubs + 1, n + 1) for h in range(1, hubs + 1)]
elif shape.startswith("late"):
    hubs = int(shape[4:])
    pairs = [(n + 1 - h, i) for i in range(1, n - hubs + 1) for h in range(1, hubs + 1)]
elif shape == "grid":
    side = int(n ** 0.5)
    for i in range(side):
        for j in range(side):
            here = i * side + j + 1
            if j + 1 < side:
                pairs.append((here, here + 1))
            if i + 1 < side:
                pairs.append((here, here + side))
pairs = pairs[:m]
rng.shuffle(pairs)
print(n, len(pairs), k)
for a, b in pairs:
    if owners == "one":
        c = 1
    elif owners == "mostly":
        c = 1 if rng.random() < 0.6 else rng.randint(1, k)
    elif owners == "parity":
        c = 1 + (a + b) % k
    else:
        c = rng.randint(1, k)
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b, c)
