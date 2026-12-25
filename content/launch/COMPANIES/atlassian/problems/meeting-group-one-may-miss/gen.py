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


n, q, shape, kind = A[1], A[2], A[3], A[4]
par = parents(n, shape)
print(n, q)
if n > 1:
    print(*par)
left = min(60000, max(2 * q, A[5]))
kids = [[] for _ in range(n + 1)]
for i, p in enumerate(par):
    kids[p].append(i + 2)
for t in range(q):
    room = left - 2 * (q - t - 1)
    k = max(2, min(room, left // (q - t)))
    if kind == "random":
        k = rng.randint(2, min(room, max(2, 2 * (left // (q - t)))))
    left -= k
    if kind == "far":
        k = min(3, k)
        team = [n, n - 1 if n > 1 else 1, 1][:k]
    elif kind == "outlier":
        g = rng.randint(1, n)
        team = [g]
        while len(team) < k - 1:
            c = kids[g]
            x = g
            while kids[x] and rng.random() < 0.6:
                x = rng.choice(kids[x])
            team.append(x)
        team.append(rng.randint(1, n))
        rng.shuffle(team)
    elif kind == "same":
        g = rng.randint(1, n)
        team = [g] * k
        team[rng.randrange(k)] = rng.randint(1, n)
    elif kind == "leaves":
        team = [rng.randint(max(1, n - 20), n) for _ in range(k)]
    else:
        team = [rng.randint(1, n) for _ in range(k)]
    print(len(team), *team)
