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
lab = None
if kind == "tree" or kind == "path" or kind == "star" or kind == "deep":
    shape = "random" if kind == "tree" else kind
    es = [(p, i + 2) for i, p in enumerate(parents(n, shape))]
elif kind == "cycle":
    es = [(i + 1, (i + 1) % n + 1) for i in range(n)]
elif kind == "double":
    es = [(p, i + 2) for i, p in enumerate(parents(n, "deep"))]
    more = [(b, a) for a, b in es if rng.random() < 0.6]
    es += more[:max(0, m - (n - 1))]
elif kind == "blobs":
    es = [(max(1, i - rng.randint(1, 3)), i) for i in range(2, n + 1)]
    more = [(i, i - 2) for i in range(3, n + 1) if i % 7 >= 3]
    es += more[:max(0, m - (n - 1))]
else:
    es = [(p, i + 2) for i, p in enumerate(parents(n, "random"))]
    while len(es) < m:
        a, b = rng.randint(1, n), rng.randint(1, n)
        if a != b:
            es.append((a, b))
rng.shuffle(es)
name = perm(n)
style = A[4] if len(A) > 4 else "mix"
if style == "mix":
    lab = [rng.choice("KS.") for _ in range(n)]
elif style == "rare":
    lab = ["."] * n
    lab[rng.randrange(n)] = "K"
    lab[rng.randrange(n)] = "S"
elif style == "half":
    lab = ["K" if i % 2 == 0 else "S" for i in range(n)]
else:
    lab = [rng.choice("K.") for _ in range(n)]
print(n, len(es))
print("".join(lab))
for a, b in es:
    print(name[a - 1], name[b - 1])
