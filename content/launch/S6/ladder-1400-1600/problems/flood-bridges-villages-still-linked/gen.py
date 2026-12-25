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


# Args: seed n q kind top. kind: random, path, star, binary, deep; rising (a long line, higher bridges further
# out, so the first one decides); equal (all bridges have height top, levels around it); broom (a long line
# with one low bridge half way, then many villages at its end).
n, q, kind, top = A[1], A[2], A[3], A[4]
if kind in ("rising", "equal", "broom"):
    print(n, q)
    half = n // 2
    for i in range(2, n + 1):
        if kind == "rising":
            print(i - 1, i)
        elif kind == "equal":
            print(rng.randint(1, i - 1), top)
        else:
            print(i - 1 if i <= half else half, 5 if i == half // 2 else rng.randint(top // 2, top))
    if kind == "rising":
        print(*[rng.randint(0, n) for _ in range(q)])
    elif kind == "equal":
        print(*[top + rng.randint(-1, 1) for _ in range(q)])
    else:
        print(*[rng.choice([4, 5, 6, rng.randint(0, top)]) for _ in range(q)])
    sys.exit()
print(n, q)
for i, p in enumerate(parents(n, kind)):
    print(p, rng.randint(1, top))
print(*[rng.randint(0, top) for _ in range(q)])
