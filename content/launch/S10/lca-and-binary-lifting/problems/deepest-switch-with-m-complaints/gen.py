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


n, q, kind, mode = A[1], A[2], A[3], A[4]
print(n, q)
if n > 1:
    print(*parents(n, kind))
left = 60000
for t in range(q):
    room = left - (q - t - 1)
    if mode == "three":
        k = 3
    elif mode == "big":
        k = 60000 // q
    else:
        k = rng.randint(1, 6)
    k = max(1, min(k, room, n))
    left -= k
    if mode == "three":
        m = 2
    elif mode == "one":
        m = 1
    elif mode == "all":
        m = k
    elif mode == "big":
        m = rng.choice([2, k // 3, k // 2 + 1, k])
        m = max(1, min(m, k))
    else:
        m = rng.randint(1, k)
    if k * 4 < n:
        pts = set()
        while len(pts) < k:
            pts.add(rng.randint(1, n))
        pts = list(pts)
        rng.shuffle(pts)
    else:
        pts = rng.sample(range(1, n + 1), k)
    print(k, m, *pts)
