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
if n == 1:
    print(1)
else:
    if kind in ("random", "deep", "binary", "path", "star", "broken", "tight"):
        up = parents(n, "deep" if kind in ("broken", "tight") else kind)
    elif kind == "broom":
        half = n // 2
        up = list(range(1, half)) + [1] * (n - half)
    elif kind == "comb":
        half = n // 2
        up = list(range(1, half)) + [rng.randint(1, half) for _ in range(n - half)]
    else:
        up = []
        for i in range(2, n + 1):
            up.append(1 if i <= 3 else (2 if i % 2 else rng.choice([2, i - 1])))
    par = [0, 0] + up
    small = n <= 8
    if kind == "wild":
        kind = "random"
    height = [0] * (n + 1)
    has = [False] * (n + 1)
    for i in range(n, 1, -1):
        p = par[i]
        has[p] = True
        if kind == "broom":
            step = 10**4 if i <= n // 2 else 1
        else:
            step = rng.randint(1, 3)
        height[p] = max(height[p], height[i] + step)
    rows = []
    for i in range(2, n + 1):
        gap = height[par[i]] - height[i]
        if kind == "broom":
            t = 10**4 if i <= n // 2 else 1
        elif kind == "tight":
            t = min(gap, 10**4)
        else:
            t = rng.randint(max(1, gap - (3 if small else 50)), min(gap, 10**4)) if gap <= 10**4 else 10**4
        need_add = max(0, gap - t)
        if kind == "tight" or rng.random() < 0.4:
            cap = need_add
        elif kind == "broom":
            cap = 10**9
        else:
            cap = need_add + rng.randint(0, 2 if small else 100)
        if small:
            cap = min(cap, 4)
        rows.append([par[i], t, cap])
    if A[2] == "broken":
        for _ in range(1 + n // 50000):
            r = rng.choice(rows)
            r[2] = max(0, r[2] - rng.randint(1, 3))
            r[1] = max(1, r[1] - rng.randint(0, 2))
    if small and A[2] == "wild":
        for r in rows:
            r[1] = rng.randint(1, 4)
            r[2] = rng.randint(0, 3)
    print(n)
    for r in rows:
        print(*r)
