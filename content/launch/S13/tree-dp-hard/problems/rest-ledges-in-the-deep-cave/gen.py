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


n, k, kind, values, mc = A[1:6]
if kind == "cater":
    up = [i - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif kind == "comb":
    h = max(2, int(n ** 0.5))
    up = [i - 1 if i <= h or (i - 1) % h else (i - 1) // h for i in range(2, n + 1)]
elif kind == "broom":
    h = n // 2
    up = [i - 1 if i <= h else rng.randint(max(1, h - 3), h) for i in range(2, n + 1)]
else:
    up = parents(n, kind)
c = arr(n, 1, mc)
if values == "same":
    c = [mc] * n
elif values == "up":
    c = [max(1, mc - (n - i)) for i in range(n)]
elif values == "down":
    c = [max(1, mc - i) for i in range(n)]
elif values == "topdear":
    kids = [0] * (n + 1)
    for p in up:
        kids[p] += 1
    c = [max(1, min(mc, kids[i + 1] * 3 + rng.randint(-2, 2))) for i in range(n)]
elif values == "scan":
    c = [1 if i % 2 else max(2, i // 2 + 2) for i in range(n)]
    c[-2] = c[-1] = mc
print(n, k)
print(*c)
print(*up)
