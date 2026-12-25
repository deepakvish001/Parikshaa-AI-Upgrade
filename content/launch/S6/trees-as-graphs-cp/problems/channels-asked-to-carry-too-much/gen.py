import random
import sys

# Args: seed n kind top [exact|full|edge]; kinds add broom, spider. exact: capacity is the load or one less;
# full: every capacity equals its load (answer 0); edge: every need is top, capacity load or one less.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "broom":
        return [i - 1 if i <= n // 2 else max(1, n // 2) for i in range(2, n + 1)]
    if kind == "spider":
        k = max(1, int(n ** 0.5))
        return [i - k if i > k + 1 else 1 for i in range(2, n + 1)]
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


def tree(n, kind):
    p = parents(n, kind) if n > 1 else []
    lab = list(range(1, n + 1))
    rng.shuffle(lab)
    E = []
    for i, q in enumerate(p):
        e = [lab[q - 1], lab[i + 1]]
        rng.shuffle(e)
        E.append(e)
    rng.shuffle(E)
    return E
n, kind, top = A[1], A[2], A[3]
print(n)
mode = A[4] if len(A) > 4 else ""
need_ = [top] * n if mode == "edge" else arr(n, 1, top)
print(*need_)
E = tree(n, kind)
if not mode:
    for e in E:
        print(*e, rng.randint(1, rng.choice([top, top * 4, top * n])))
else:
    g = [[] for _ in range(n + 1)]
    for a, b in E:
        g[a].append(b)
        g[b].append(a)
    par, order = [0] * (n + 1), [1]
    for x in order:
        for y in g[x]:
            if y != par[x]:
                par[y] = x
                order.append(y)
    load = [0] + need_
    for x in reversed(order[1:]):
        load[par[x]] += load[x]
    for a, b in E:
        low = b if par[b] == a else a
        print(a, b, max(1, load[low] - (0 if mode == "full" else rng.randint(0, 1))))
