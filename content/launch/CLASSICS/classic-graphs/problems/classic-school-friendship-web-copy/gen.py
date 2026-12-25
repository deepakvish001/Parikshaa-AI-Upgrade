import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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


n, kind = A[1], A[2]
if kind == "complete":
    pairs = [(i, j) for i in range(1, n + 1) for j in range(i + 1, n + 1)]
elif kind == "cycle":
    pairs = [(i, i % n + 1) for i in range(1, n + 1)] if n > 2 else [(i, i + 1) for i in range(1, n)]
else:
    base = {"tree": "random", "dense": "random"}.get(kind, kind)
    ps = parents(n, base) if n > 1 else []
    names = list(range(1, n + 1))
    if kind not in ("path", "star"):
        rng.shuffle(names)
    pairs = [(names[p - 1], names[i + 1]) for i, p in enumerate(ps)]
    if kind in ("random", "dense") and n > 2:
        have = {(min(a, b), max(a, b)) for a, b in pairs}
        want = min(50000, n * (n - 1) // 2, len(pairs) + (n // 2 if kind == "random" else 6 * n))
        while len(have) < want:
            a, b = rng.randint(1, n), rng.randint(1, n)
            if a != b and (min(a, b), max(a, b)) not in have:
                have.add((min(a, b), max(a, b)))
                pairs.append((a, b))
rng.shuffle(pairs)
print(n, len(pairs))
for a, b in pairs:
    print(a, b)
