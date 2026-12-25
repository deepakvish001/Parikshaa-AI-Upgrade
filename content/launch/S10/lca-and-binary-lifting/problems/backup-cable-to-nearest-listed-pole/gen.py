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


n, total, kind, lengths, lists = A[1], A[2], A[3], A[4], A[5]
if kind in ("random", "path", "star", "binary", "deep"):
    up = parents(n, kind)
elif kind == "broom":
    half = max(1, n // 2)
    up = [i - 1 if i <= half else half for i in range(2, n + 1)]
elif kind == "comb":
    up = []
    spine = 1
    for i in range(2, n + 1):
        up.append(spine)
        if i % 2 == 0:
            spine = i
elif kind == "spider":
    up = [1 if i <= 9 else i - 8 for i in range(2, n + 1)]
else:
    up = [rng.randint(max(1, i - 4), i - 1) for i in range(2, n + 1)]
if lengths == "one":
    size = [1] * (n - 1)
elif lengths == "big":
    size = [rng.randint(999000, 10**6) for _ in range(n - 1)]
elif lengths == "mixed":
    size = [rng.choice([1, 2, 50]) for _ in range(n - 1)]
else:
    size = [rng.randint(1, 9) for _ in range(n - 1)]
kids = [False] * (n + 1)
for p in up:
    kids[p] = True
leaves = [v for v in range(1, n + 1) if not kids[v]]
chosen, left = [], total
while left >= 2:
    if lists == "one":
        k = left
    elif lists == "pairs":
        k = 2
    else:
        k = rng.randint(2, max(2, min(left, total // 3 + 2)))
    pool = leaves if lists == "leaves" and len(leaves) >= 2 else range(1, n + 1)
    k = min(k, len(pool))
    chosen.append(rng.sample(pool, k))
    left -= k
    if lists == "one":
        break
print(n, len(chosen))
print(*up)
print(*size)
for poles in chosen:
    print(len(poles), *poles)
