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


# Args: seed top kind. Tree shapes: path star binary deep random.
# Aimed kinds: star (one hub, two equal best branches), broom (long path ending in a hub),
# rich (huge supply, tiny cost), lure (losing steps before a rich far camp), even (all ties).
top, kind = A[1], A[2]
if kind in ("star", "broom", "rich", "lure", "even"):
    n = top
    label = perm(n)
    if kind == "star":
        up = [1] * (n - 1)
    elif kind == "broom":
        up = list(range(1, n // 2)) + [n // 2] * (n - n // 2)
    elif kind == "lure":
        up = list(range(1, n))
    else:
        up = parents(n, "random" if kind == "even" else "deep")
    if kind == "rich":
        v, w = [10000] * n, [1] * (n - 1)
    elif kind == "even":
        v, w = [7] * n, [3] * (n - 1)
    elif kind == "lure":
        v = [10000 if i % 500 == 499 else 0 for i in range(n)]
        w = [rng.randint(1, 30) for _ in range(n - 1)]
    else:
        v = [rng.randint(0, 20) for _ in range(n)]
        w = [rng.randint(1, 15) for _ in range(n - 1)]
        v[n - 1] = v[n - 2] = 10000
    placed = [0] * n
    for i in range(n):
        placed[label[i] - 1] = v[i]
    print(n)
    print(*placed)
    for i, u in enumerate(up):
        print(label[u - 1], label[i + 1], w[i])
    sys.exit()
n = rng.randint(max(1, top // 2), top)
if A[0] >= 40:
    n = top
print(n)
print(*[rng.randint(0, 20) for _ in range(n)])
if n > 1:
    label = perm(n)
    for i, u in enumerate(parents(n, kind)):
        print(label[u - 1], label[i + 1], rng.randint(1, 15))
