import random
import sys

# Args: seed n kind share [top] [in|out]; kinds add broom, spider. top is the largest length (small top gives many ties).
# in: every channel points toward one hidden junction; out: every channel points away from it.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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
n, kind, share = A[1], A[2], A[3]
k = max(1, n * share // 100)
print(n, k)
print(*rng.sample(range(1, n + 1), k))
top = A[4] if len(A) > 4 else 10000
way = A[5] if len(A) > 5 else ""
E = tree(n, kind)
if way:
    g = [[] for _ in range(n + 1)]
    for a, b in E:
        g[a].append(b)
        g[b].append(a)
    root = rng.randint(1, n)
    par, order = [0] * (n + 1), [root]
    for x in order:
        for y in g[x]:
            if y != par[x]:
                par[y] = x
                order.append(y)
    E = [[a, b] if (par[b] == a) == (way == "out") else [b, a] for a, b in E]
for e in E:
    print(*e, rng.randint(1, top))
