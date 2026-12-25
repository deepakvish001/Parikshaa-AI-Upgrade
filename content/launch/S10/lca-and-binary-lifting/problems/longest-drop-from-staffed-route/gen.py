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


n, q, kind, lengths, plans = A[1], A[2], A[3], A[4], A[5]
if kind in ("random", "path", "star", "binary", "deep"):
    up = parents(n, kind) if n > 1 else []
elif kind == "broom":
    half = n // 2
    up = [i - 1 if i <= half else half for i in range(2, n + 1)]
elif kind == "comb":
    up = [1] * (n - 1)
    spine = 1
    for i in range(2, n + 1):
        if i % 2 == 0:
            up[i - 2] = spine
            spine = i
        else:
            up[i - 2] = spine
elif kind == "three":
    up = [1 if i <= 4 else i - 3 for i in range(2, n + 1)]
else:
    up = [1 if i <= 6 else rng.randint(max(2, i - 6), i - 1) for i in range(2, n + 1)]
print(n, q)
if n > 1:
    print(*up)
    if lengths == "one":
        print(*[1] * (n - 1))
    elif lengths == "big":
        print(*[rng.randint(999999000, 10**9) for _ in range(n - 1)])
    else:
        print(*[rng.randint(1, 9) for _ in range(n - 1)])
kids = [False] * (n + 1)
for p in up:
    kids[p] = True
leaves = [v for v in range(1, n + 1) if not kids[v]]
for _ in range(q):
    if plans == "leaves":
        print(rng.choice(leaves), rng.choice(leaves))
    elif plans == "same":
        v = rng.randint(1, n)
        print(v, v)
    elif plans == "low":
        print(rng.randint(1, min(n, 8)), rng.randint(1, min(n, 8)))
    elif plans == "long":
        print(n - rng.randint(0, min(n - 1, 3)), rng.randint(1, min(n, 3)))
    else:
        print(rng.randint(1, n), rng.randint(1, n))
