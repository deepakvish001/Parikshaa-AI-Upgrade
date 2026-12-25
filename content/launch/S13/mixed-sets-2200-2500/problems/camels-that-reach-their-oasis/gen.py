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


n, m, tree, water, ends, big = A[1], A[2], A[3], A[4], A[5], A[6]
up = [0, 0] + parents(n, tree)
kids = [[] for _ in range(n + 1)]
for v in range(2, n + 1):
    kids[up[v]].append(v)
starts = [[] for _ in range(n + 1)]
for i in range(m):
    if ends == "deep":
        s = rng.randint(max(1, n - n // 10), n)
    elif ends == "own":
        s = i % n + 1
    else:
        s = rng.randint(1, n)
    starts[s].append(i)
stop, at = [0] * m, [0] * m
road, todo = [], [1]
while todo:
    v = todo.pop()
    if v < 0:
        road.pop()
        continue
    road.append(v)
    for i in starts[v]:
        at[i] = v
        if ends == "own":
            stop[i] = v
        elif ends == "root":
            stop[i] = 1
        elif ends == "near":
            stop[i] = road[max(0, len(road) - rng.randint(1, 3))]
        elif ends == "mix":
            stop[i] = 1 if rng.random() < 0.5 else road[max(0, len(road) - rng.randint(1, 3))]
        else:
            stop[i] = rng.choice(road)
    todo.append(-v)
    todo.extend(kids[v])
size = [rng.randint(1, big) for _ in range(m)]
if ends == "own":
    size = [big] * m
if water == "tight":
    cap = [min(10**5, rng.randint(0, 2 * big)) for _ in range(n)]
elif water == "plenty":
    cap = [10**5] * n
elif water == "none":
    cap = [0] * n
elif water == "one":
    cap = [min(10**5, rng.randint(big, 3 * big)) for _ in range(n)]
    cap[rng.randrange(n)] = rng.randint(0, 1)
else:
    cap = [min(10**5, 1 + big * m * (n - v) // (2 * n)) for v in range(n)][::-1] if water == "narrow" else [min(10**5, rng.randint(big, big * 4)) for _ in range(n)]
print(n, m)
if n > 1:
    print(*up[2:])
print(*cap)
for i in range(m):
    print(at[i], stop[i], size[i])
