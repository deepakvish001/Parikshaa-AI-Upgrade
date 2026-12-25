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


n, limit, kind, values, mc, ma = A[1:7]
if kind == "cater":
    up = [i - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif kind == "comb":
    h = max(2, int(n ** 0.5))
    up = [i - 1 if i <= h or (i - 1) % h else (i - 1) // h for i in range(2, n + 1)]
elif kind == "legs":
    # many short lines that hang from chamber 1, with their numbers mixed
    legs = max(2, n // 6)
    up = [1 if i <= legs + 1 else i - legs for i in range(2, n + 1)]
else:
    up = parents(n, kind)
c = arr(n, 1, mc)
a = arr(n, 1, ma)
if values == "same":
    c, a = [mc] * n, [ma] * n
elif values == "ratio":
    a = [min(ma, max(1, x * (ma // mc) + rng.randint(-2, 2))) for x in c]
elif values == "deep":
    # little coal near the lift, much of it at the ends
    kids = [0] * (n + 1)
    for p in up:
        kids[p] += 1
    a = [rng.randint(max(1, ma // 2), ma) if kids[i + 1] == 0 else 1 for i in range(n)]
elif values == "wall":
    # chambers near the lift take many days
    c = [mc if i < n // 3 else 1 for i in range(n)]
elif values == "cheap":
    c = [1] * n
print(n, limit)
print(*c)
print(*a)
print(*up)
