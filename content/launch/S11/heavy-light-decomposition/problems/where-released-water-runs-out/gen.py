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


def tree(n, kind):
    if kind in ("random", "path", "star", "binary", "deep"):
        return parents(n, kind)
    half = max(1, n // 2)
    if kind == "comb":
        return [v - 1 if v <= half else min(half, v - half) for v in range(2, n + 1)]
    if kind == "broom":
        return [v - 1 if v <= half else half for v in range(2, n + 1)]
    if kind == "arms":
        return [1 if v <= 3 else v - 2 for v in range(2, n + 1)]
    bush = []
    for v in range(2, n + 1):
        bush.append(v // 2 if v < 64 else (v - 1 if rng.random() < 0.97 else rng.randint(32, 63)))
    return bush


def pick(n, far):
    if far and n > 10:
        return rng.randint(n - n // 10, n)
    return rng.randint(1, n)


n, q, kind, top, style = A[1], A[2], A[3], A[4], A[5]
up = [0, 0] + tree(n, kind)
far = kind in ("path", "arms", "comb", "broom", "bush", "deep")
deep = [0] * (n + 1)
size = [0] + [1] * n
for v in range(2, n + 1):
    deep[v] = deep[up[v]] + 1
for v in range(n, 1, -1):
    size[up[v]] += size[v]
need = [rng.randint(max(1, top - top // 2), top) for _ in range(n)]
print(n, q)
print(*up[2:])
print(*need)
mean = sum(need) / n
spread = 0.0
for j in range(q):
    if j < q - 1 and rng.random() < (0.3 if style != "dry" else 0.6):
        u = rng.randint(1, n) if rng.random() < 0.6 else rng.randint(1, min(n, 4))
        x = rng.randint(1, top) if style != "dry" else top
        spread += x * size[u] / n
        print(2, u, x)
        continue
    u, v = pick(n, far), pick(n, rng.random() < 0.5 and far)
    if rng.random() < 0.5:
        u, v = v, u
    hops = max(abs(deep[u] - deep[v]), 1) + (0 if far else min(deep[u], deep[v]))
    if style == "rich":
        w = rng.randint(10**12, 10**13) if rng.random() < 0.5 else rng.randint(1, int((hops + 1) * (mean + spread) * 2))
    elif n <= 100:
        w = rng.randint(1, max(2, int((hops + 1) * (mean + spread))))
    else:
        w = max(1, int(hops * (mean + spread) * rng.random() * 1.2))
    print(1, u, v, min(w, 10**13))
