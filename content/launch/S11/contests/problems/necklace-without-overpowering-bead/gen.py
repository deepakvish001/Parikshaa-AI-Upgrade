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


n, kind = A[1], A[2]
big = 10**6
edge = [(p, i + 2) for i, p in enumerate(parents(n, "random"))]
w = [rng.randint(1, 6) for _ in range(n)]
if kind in ("path", "star", "binary", "deep"):
    edge = [(p, i + 2) for i, p in enumerate(parents(n, kind))]
elif kind == "equal":
    w = [rng.choice([1, big])] * n
elif kind == "two":
    w = [rng.choice([1, 2]) for _ in range(n)]
elif kind == "powers":
    edge = [(i, i + 1) for i in range(1, n)]
    w = [1 << min(i, 19) for i in range(n)]
elif kind == "heavy":
    w = [rng.randint(1, 3) for _ in range(n)]
    for _ in range(max(1, n // 5)):
        w[rng.randrange(n)] = rng.randint(5, 12)
elif kind == "wide":
    w = [rng.randint(1, big) for _ in range(n)]
elif kind == "allbig":
    edge = [(i, i + 1) for i in range(1, n)]
    w = [big] * n
elif kind == "starone":
    edge = [(1, i) for i in range(2, n + 1)]
    w = [1] * n
elif kind == "starheavy":
    edge = [(1, i) for i in range(2, n + 1)]
    w = [big] + [rng.randint(big // 2 + 1, big) for _ in range(n - 1)]
elif kind == "brooms":
    half = n // 2
    edge = [(i, i + 1) for i in range(1, half)]
    edge += [(half, i) for i in range(half + 1, n + 1)]
    w = [rng.randint(big // 2, big) for _ in range(n)]
elif kind == "pathsmall":
    edge = [(i, i + 1) for i in range(1, n)]
    w = [rng.randint(1, 3) for _ in range(n)]
name = list(range(1, n + 1)) if kind == "starone" else perm(n)
out = [0] * n
for i in range(n):
    out[name[i] - 1] = w[i]
print(n)
print(*out)
lines = [(name[u - 1], name[v - 1]) for u, v in edge]
rng.shuffle(lines)
for u, v in lines:
    if kind != "starone" and rng.randrange(2):
        u, v = v, u
    print(u, v)
