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


n, big, kind = A[1], A[2], A[3]
if kind == "broom":
    half = n // 2
    up = [v - 1 if v <= half else half for v in range(2, n + 1)]
    step = 1
    gain = [min(big, v * step) for v in range(1, half + 1)] + [-big] * (n - half)
elif kind == "steps":
    up = parents(n, "path")
    blocks = rng.randint(3, 6)
    levels = sorted(rng.randint(-big, big) for _ in range(blocks - 2))
    levels = [-big] + levels + [big]
    gain = [levels[i * blocks // n] for i in range(n)]
elif kind in ("flat", "near", "straight"):
    up = parents(n, "path" if kind != "near" else "deep")
    if kind == "straight":
        gain = [big] * n
    elif kind == "flat":
        gain = [big - rng.randrange(2) for _ in range(n)]
    else:
        gain = [big - (rng.randrange(20) == 0) for _ in range(n)]
else:
    up = parents(n, kind)
    gain = arr(n, -big, big)
print(n)
print(*gain)
if n > 1:
    print(*up)
