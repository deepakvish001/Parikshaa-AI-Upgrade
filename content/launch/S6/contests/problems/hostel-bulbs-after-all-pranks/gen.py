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


n, q, kind = A[1], A[2], A[3]
if kind in ("path", "once", "root"):
    up = parents(n, "path")
elif kind in ("star", "starmany"):
    up = parents(n, "star")
elif kind == "binary":
    up = parents(n, "binary")
elif kind == "deep":
    up = parents(n, "deep")
else:
    up = parents(n, "random")
if kind == "dark":
    lights = "0" * n
elif kind == "lit":
    lights = "1" * n
else:
    lights = "".join(rng.choice("01") for _ in range(n))
if kind in ("root", "starmany"):
    pressed = [1] * q
elif kind == "once":
    pressed = [1 + i % n for i in range(q)]
elif kind == "same":
    x = rng.randint(1, n)
    pressed = [x] * q
elif kind == "pairs":
    half = [rng.randint(1, n) for _ in range((q + 1) // 2)]
    pressed = (half + half)[:q]
elif kind in ("path", "star"):
    pressed = [rng.randint(1, max(1, n // 20)) for _ in range(q)]
else:
    pressed = [rng.randint(1, n) for _ in range(q)]
print(n, q)
print(*up)
print(lights)
print(*pressed)
