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


n, m, kind, mode, most, dear, high = A[1], A[2], A[3], A[4], A[5], A[6], A[7]
if kind == "broom":
    # a long way, then a fan
    half = max(1, n // 2)
    up = [max(1, min(i - 1, half)) for i in range(2, n + 1)]
elif kind == "comb":
    # a long way with a dead end at every place
    up = [i - 1 if i % 2 == 0 else max(1, i - 2) for i in range(2, n + 1)]
else:
    up = parents(n, kind)
print(n, m)
left = 6 * 10**4
for i, p in enumerate(up):
    z = rng.randint(0, high)
    t = min(left, rng.randint(0, most))
    c = sorted((rng.randint(0, dear) for _ in range(t)), reverse=True)
    if mode == "free":
        z = 0
    elif mode == "bare":
        # most lanes have nothing to pick
        if rng.random() < 0.7:
            t, c = 0, []
    elif mode == "flat":
        c = [dear] * t
    elif mode == "steep":
        c = [dear] + [0] * (t - 1) if t else []
    elif mode == "top":
        # everything to pick is near the gate, everything to pay is far away
        if i > n // 3:
            t, c = 0, []
        else:
            z = 0
    elif mode == "deep":
        if i < n // 2:
            t, c = 0, []
        else:
            z = 0
    elif mode == "max":
        z = high
        c = [dear - rng.randint(0, 1) for _ in range(t)]
        c.sort(reverse=True)
    left -= len(c)
    print(p, z, len(c), *c)
