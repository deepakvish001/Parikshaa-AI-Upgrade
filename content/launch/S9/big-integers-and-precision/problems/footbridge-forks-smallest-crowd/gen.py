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
if kind == "comb":
    up, spine = [], 1
    for v in range(2, n + 1):
        up.append(spine)
        if v % 2 == 0:
            spine = v
elif kind == "bush":
    up, spine, have = [], 1, 0
    want = rng.choice([2, 3, 5, 7])
    for v in range(2, n + 1):
        up.append(spine)
        have += 1
        if have == want:
            spine, have, want = v, 0, rng.choice([2, 3, 4, 5, 6, 7])
elif kind == "mixed":
    up, v, frontier = [], 2, [1]
    while v <= n:
        at = frontier.pop(rng.randrange(len(frontier)))
        c = min(rng.choice([1, 2, 3, 4, 5, 8, 9]), n - v + 1)
        for _ in range(c):
            up.append(at)
            frontier.append(v)
            v += 1
else:
    up = parents(n, kind)
print(n)
if n > 1:
    print(*up)
