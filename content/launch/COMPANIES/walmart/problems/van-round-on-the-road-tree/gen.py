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
up = []
q = 0
days = []
if kind in ("random", "path", "star", "deep", "binary"):
    up = parents(n, kind)
    top = rng.choice([1, 3, 9])
    ln = [rng.randint(1, top) for _ in range(n - 1)]
    for _ in range(rng.randint(1, 5)):
        days.append((rng.randint(1, n), [rng.randint(1, n) for _ in range(rng.randint(1, 5))]))
else:
    top = 10**6
    if kind == "bigrandom":
        up = parents(n, "random")
        for _ in range(4000):
            days.append((rng.randint(1, n), [rng.randint(1, n) for _ in range(10)]))
    elif kind == "bigdeep":
        up = parents(n, "deep")
        for _ in range(8000):
            days.append((rng.randint(1, n), [rng.randint(1, n) for _ in range(5)]))
    elif kind == "manydays":
        up = parents(n, "binary")
        for _ in range(13000):
            days.append((rng.randint(1, n), [rng.randint(1, n)]))
    elif kind == "path":
        pass
    if kind == "longpath":
        up = parents(n, "path")
        for _ in range(8000):
            days.append((rng.randint(n // 3, 2 * n // 3), [rng.randint(1, 100), rng.randint(n - 100, n)]))
    elif kind == "onebig":
        up = parents(n, "random")
        days.append((rng.randint(1, n), [rng.randint(1, n) for _ in range(40000)]))
    elif kind == "comb":
        up = [v - 2 if v % 2 else v - 1 for v in range(2, n + 1)]
        up = [max(1, x) for x in up]
        for _ in range(8000):
            days.append((rng.randint(1, n), [rng.randint(1, n) for _ in range(5)]))
    elif kind == "broom":
        up = [v - 1 if v <= n // 2 else n // 2 for v in range(2, n + 1)]
        days.append((1, list(range(n // 2 + 1, n + 1))))
        for _ in range(5000):
            days.append((rng.randint(n // 2 + 1, n), [rng.randint(1, n) for _ in range(3)]))
    ln = [rng.randint(top - 1000, top) for _ in range(n - 1)]
print(n, len(days))
if n > 1:
    print(*up)
    print(*ln)
for s, stops in days:
    print(s, len(stops), *stops)
