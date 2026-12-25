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


n, kind, how = A[1], A[2], A[3]
if kind == "broom":
    handle = n // 3
    up = [i - 1 if i <= handle + 1 else handle + 1 for i in range(2, n + 1)]
elif kind == "arms":
    up = [1 if i <= 3 else i - 2 for i in range(2, n + 1)]
elif kind == "fork":
    stem = n // 2
    up = []
    for i in range(2, n + 1):
        if i <= stem:
            up.append(i - 1)
        elif i <= stem + 2:
            up.append(stem)
        else:
            up.append(i - 2)
elif kind == "comb":
    half = n // 2
    up = [i - 1 if i <= half else i - half for i in range(2, n + 1)]
else:
    up = parents(n, kind)
label = [1] + rng.sample(range(2, n + 1), n - 1)
pairs = [(label[i - 1], label[up[i - 2] - 1]) for i in range(2, n + 1)]
rng.shuffle(pairs)
if how == "all":
    pick = list(range(1, n + 1))
elif how == "leaves":
    inner = set(up)
    pick = [label[i - 1] for i in range(1, n + 1) if i not in inner]
elif how == "one":
    pick = [label[n - 1]]
elif how == "few":
    pick = rng.sample(range(1, n + 1), min(n, rng.randint(2, 4)))
elif how == "half":
    pick = rng.sample(range(1, n + 1), max(1, n // 2))
else:
    pick = rng.sample(range(1, n + 1), rng.randint(1, n))
print(n, len(pick))
for a, b in pairs:
    if rng.randint(0, 1):
        a, b = b, a
    print(a, b)
print(*pick)
