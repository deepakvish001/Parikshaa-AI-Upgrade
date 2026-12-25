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
if n == 1:
    print(1)
else:
    if kind in ("random", "path", "star", "binary", "deep"):
        up = parents(n, kind)
    elif kind == "broom":
        half = n // 2
        up = [i if i < half else half for i in range(1, n)]
    elif kind == "twins":
        # two equal branches at the panel (and one spare wire when n is even)
        half = (n - 1) // 2
        inner = parents(half, "random") if half > 1 else []
        up = []
        for box in range(2, n + 1):
            if box <= half + 1:
                up.append(1 if box == 2 else inner[box - 3] + 1)
            elif box <= 2 * half + 1:
                up.append(1 if box == half + 2 else inner[box - half - 3] + half + 1)
            else:
                up.append(1)
    elif kind == "legs":
        legs = rng.randint(2, 5)
        up = [1 if i <= legs else i + 1 - legs for i in range(1, n)]
    else:
        stem = max(1, n * 3 // 4)
        up = [i if i < stem else rng.randint(1, stem) for i in range(1, n)]
    names = [1] + rng.sample(range(2, n + 1), n - 1)
    wires = []
    for i, p in enumerate(up):
        a, b = names[p - 1], names[i + 1]
        if rng.random() < 0.5:
            a, b = b, a
        wires.append((a, b))
    rng.shuffle(wires)
    print(n)
    for a, b in wires:
        print(a, b)
