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


def numbers(par):
    adj = [[] for _ in range(n)]
    for i, p in enumerate(par, 1):
        adj[p - 1].append(i)
        adj[i].append(p - 1)

    def bfs(s):
        dist = [-1] * n
        dist[s] = 0
        queue = [s]
        for u in queue:
            for v in adj[u]:
                if dist[v] < 0:
                    dist[v] = dist[u] + 1
                    queue.append(v)
        return dist

    first = bfs(0)
    x = bfs(first.index(max(first)))
    y = bfs(x.index(max(x)))
    return [max(a, b) for a, b in zip(x, y)]


shape = {"path": "path", "star": "star", "deep": "deep", "binary": "binary"}.get(kind, rng.choice(["random", "deep", "binary"]))
e = numbers(parents(n, shape)) if n > 1 else [0]
top = max(e)
mid = (top + 1) // 2
if kind == "bump":
    i = rng.randrange(n)
    e[i] = max(0, min(n, e[i] + rng.choice([-1, 1])))
elif kind == "extramid":
    spots = [i for i in range(n) if e[i] > mid and e.count(e[i]) > 2] if n <= 50 else []
    if not spots:
        counts = {}
        for x in e:
            counts[x] = counts.get(x, 0) + 1
        spots = [i for i in range(n) if e[i] > mid and counts[e[i]] > 2]
    if spots:
        e[rng.choice(spots)] = mid
    else:
        e[rng.randrange(n)] = mid
elif kind == "low":
    counts = {}
    for x in e:
        counts[x] = counts.get(x, 0) + 1
    spots = [i for i in range(n) if e[i] > mid and counts[e[i]] > 2]
    i = rng.choice(spots) if spots else rng.randrange(n)
    e[i] = max(0, mid - 1)
elif kind == "lonely":
    spots = [i for i in range(n) if e[i] == top]
    for i in spots[1:]:
        e[i] = max(0, top - 1)
elif kind == "random":
    big = rng.randint(1, 4)
    e = [rng.randint(max(0, big // 2), big) for _ in range(n)]
elif kind == "equal":
    v = rng.randint(0, 2)
    e = [v] * n
elif kind == "huge":
    e = [n] * n
elif kind == "broom":
    half = n // 2
    par = list(range(1, half)) + [half] * (n - half)
    e = numbers(par)
rng.shuffle(e)
print(n)
print(*e)
