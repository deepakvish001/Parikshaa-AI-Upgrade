# Args: seed n kind(path|star|binary|deep|random|tie|far|ends|crowd) pct
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, kind, pct = A[1], A[2], A[3]

if kind in ("tie", "far", "ends", "crowd"):
    plot = [0] * n
    if kind == "tie":  # every outer village costs the same
        p, length = parents(n, "star"), [5] * (n - 1)
        viewers = [100] + [0] * (n - 1)
        for i in rng.sample(range(1, n), 50):
            plot[i] = 1
    elif kind == "far":  # the only plot is at one end of a long road
        p, length = parents(n, "path"), [100] * (n - 1)
        viewers, plot[n - 1] = [100] * n, 1
    elif kind == "ends":  # plots at two equal ends of a star with two viewers groups
        p, length = parents(n, "star"), [100] * (n - 1)
        viewers = [0] * n
        viewers[1] = viewers[n - 1] = 100
        plot[n - 1] = plot[1] = 1
    else:  # most viewers live in a village without a plot
        p, length = parents(n, "binary"), arr(n - 1, 1, 100)
        viewers, plot = [0] * n, [1] * n
        for i in rng.sample(range(n), 50):
            viewers[i] = 1
        viewers[n - 1], plot[n - 1] = 100, 0
        for i in range(0, n, 2):
            plot[i] = 0
    print(n)
    print(*viewers)
    print(*plot)
    print(*p)
    print(*length)
    sys.exit()
print(n)
print(*arr(n, 0, 100 if n > 40 else 9))
plot = [1 if rng.randint(1, 100) <= pct else 0 for _ in range(n)]
plot[rng.randrange(n)] = 1
print(*plot)
if n > 1:
    print(*parents(n, kind))
    print(*arr(n - 1, 1, 100 if n > 40 else 9))
