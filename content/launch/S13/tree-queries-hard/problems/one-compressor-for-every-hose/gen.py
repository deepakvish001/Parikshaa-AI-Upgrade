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


def tree(n, kind):
    # parent of cave 2..n, always a smaller number
    if kind == "arms":
        return [max(1, i - 2) for i in range(2, n + 1)]
    if kind == "comb":
        half = (n + 1) // 2
        return [i - 1 if i <= half else i - half for i in range(2, n + 1)]
    if kind == "bush":
        k = max(1, int(n ** 0.5))
        return [i - k if i > k + 1 else 1 for i in range(2, n + 1)]
    if kind == "broom":
        # a long line whose last cave has many side caves
        half = (n + 1) // 2
        return [i - 1 if i <= half else half for i in range(2, n + 1)]
    return parents(n, kind)


n, kind, mode = A[1], A[2], A[3]
up = [0, 0] + tree(n, kind)
HIGH, LOSS = 10 ** 7, 10 ** 5
if mode == "any":
    a, b = arr(n, 0, HIGH), arr(n, 0, LOSS)
elif mode == "small":
    a, b = arr(n, 0, 12), arr(n, 0, 4)
elif mode == "tiny":
    a, b = arr(n, 0, 3), arr(n, 0, 1)
elif mode == "flat":
    a, b = arr(n, 0, 9), [0] * n
elif mode == "same":
    # one loss for all hoses
    a, b = arr(n, 0, 3 * n), [rng.randint(1, 5)] * n
elif mode == "max":
    a, b = [HIGH] * n, [LOSS] * n
elif mode == "trade":
    # a large need comes with a small loss
    b = arr(n, 0, max(3, n // 3))
    most = max(b)
    a = [min(HIGH, 2 * n * (most - x) // 3 + rng.randint(0, n)) for x in b]
elif mode == "border":
    # lines that touch a curve, seen from the middle of the mine: very many of them matter
    dist = [0] * (n + 1)
    x, d = (n + 1) // 2, 0
    seen = {x}
    while x != 1:
        x = up[x]
        d += 1
        dist[x] = d
        seen.add(x)
    for v in range(2, n + 1):
        if v not in seen:
            dist[v] = dist[up[v]] + 1
    a, b = [], []
    for v in range(1, n + 1):
        top = min(3000, n // 2)
        while top * (top + dist[v]) > HIGH:
            top = top * 3 // 4
        k = rng.randint(0, top)
        roof = HIGH if n > 300 else (n // 2) * (n // 2 + n)
        b.append(k)
        a.append(roof - k * k - k * dist[v])
print(n)
print(*up[2:])
print(*a)
print(*b)
