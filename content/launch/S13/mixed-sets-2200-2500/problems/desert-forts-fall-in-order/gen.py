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


n, engines, top, kind = A[1], A[2], A[3], A[4]
shape = {"hub": "star", "line": "path", "rise": "random", "flat": "random", "two": "random", "zig": "path", "brush": "star"}.get(kind, kind)
s = arr(n, 1, top)
if kind == "flat":
    s = [top] * n
if kind == "two":
    s = [rng.choice([1, top]) for _ in range(n)]
if kind == "hub":
    s[0] = top // 2 + 1
if kind == "rise":
    s.sort()
if kind == "zig":
    s = [top - (i % 7) if i % 2 else 1 + i % 5 for i in range(n)]
p = parents(n, shape) if n > 1 else []
if kind == "brush":
    hubs = max(1, int(n ** 0.5) // 2)
    p = [rng.randint(1, min(i - 1, hubs)) for i in range(2, n + 1)]
    for i in range(min(hubs, n)):
        s[i] = max(1, top // 3 + rng.randint(-2, 2)) if top > 9 else rng.randint(1, top)
print(n, engines)
print(*s)
if n > 1:
    print(*p)
