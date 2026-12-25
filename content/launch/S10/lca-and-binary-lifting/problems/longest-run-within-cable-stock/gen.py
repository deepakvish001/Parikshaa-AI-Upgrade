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


n, m, kind, mode = A[1], A[2], A[3], A[4]
if kind == "comb":
    par = [max(1, i - 2) for i in range(2, n + 1)]
else:
    par = parents(n, kind)
if mode in ("huge", "max"):
    ln = [1000] * (n - 1)
elif mode == "one":
    ln = [1] * (n - 1)
else:
    ln = arr(n - 1, 1, 9 if n < 100 else 1000)
full = [0, 0] + par
far = [0] * (n + 1)
for i in range(2, n + 1):
    far[i] = far[full[i]] + ln[i - 2]
reach = max(far)
if mode in ("huge", "max"):
    budget = 10**9
elif mode == "zero":
    budget = 0
elif mode == "half":
    budget = reach
else:
    budget = rng.randint(0, 2 * reach + 1)
if mode == "max":
    req = [n if j % 2 else max(1, n - 1) for j in range(m)]
    req[::97] = arr(len(req[::97]), 1, n)
elif mode == "zero" or kind == "star" and n < 100:
    req = []
    while len(req) < m:
        req += [rng.randint(1, n)] * rng.randint(1, 3)
    req = req[:m]
elif mode == "few":
    pick = arr(4, 1, n)
    req = [rng.choice(pick) for j in range(m)]
else:
    req = arr(m, 1, n)
print(n, m, budget)
print(*par)
print(*ln)
print(*req)
