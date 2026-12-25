import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, m, kind = A[1], A[2], A[3]
pairs = []
if kind in ("random", "double"):
    if n > 1:
        for _ in range(m):
            x = rng.randint(1, n)
            y = rng.randint(1, n - 1)
            pairs.append((x, y + (y >= x)))
    if kind == "double" and pairs:
        pairs = pairs[: max(1, m // 2)]
        pairs += [rng.choice(pairs)[::-1] for _ in range(m - len(pairs))]
elif kind == "tree":
    pairs = [(v, u) for v, u in zip(range(2, n + 1), parents(n, "random"))]
elif kind == "line":
    pairs = [(v, v + 1) for v in range(1, n)]
    if m >= n:
        pairs.append((1, 3) if rng.random() < 0.5 else (n - 2, n))
elif kind == "ring":
    pairs = [(v, v % n + 1) for v in range(1, n + 1)] if n > 1 else []
elif kind == "even":
    for _ in range(m):
        if n > 1:
            pairs.append((2 * rng.randint(1, n // 2), 2 * rng.randint(1, (n + 1) // 2) - 1))
else:
    # small rings joined by single links or at a common oasis
    v = 1
    old = [1]
    while v < n and len(pairs) < m:
        c = old[-1] if kind == "chain" else rng.choice(old)
        if rng.random() < 0.45:
            v += 1
            pairs.append((c, v))
            old.append(v)
        else:
            k = rng.choice([1, 2, 3, 3, 3, 4, 5]) if kind != "evenrings" else rng.choice([1, 3, 3, 5])
            k = min(k, n - v)
            if len(pairs) + k + 1 > m:
                break
            ring = [c] + list(range(v + 1, v + k + 1)) + [c]
            pairs += list(zip(ring, ring[1:]))
            old += range(v + 1, v + k + 1)
            v += k
    if kind == "evenrings" and n > 2 and len(pairs) < m:
        pairs.append((1, pairs[0][1]))
pairs = pairs[:m]
rng.shuffle(pairs)
names = perm(n)
print(n, len(pairs))
for x, y in pairs:
    print(names[x - 1], names[y - 1])
