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


def tree(n, kind):
    if kind in ("random", "path", "star", "binary", "deep"):
        return parents(n, kind)
    half = max(1, n // 2)
    if kind == "comb":
        return [v - 1 if v <= half else min(half, v - half) for v in range(2, n + 1)]
    if kind == "broom":
        return [v - 1 if v <= half else half for v in range(2, n + 1)]
    if kind == "arms":
        return [1 if v <= 3 else v - 2 for v in range(2, n + 1)]
    bush = []
    for v in range(2, n + 1):
        bush.append(v // 2 if v < 64 else (v - 1 if rng.random() < 0.97 else rng.randint(32, 63)))
    return bush


def pick(n, far):
    if far and n > 10:
        return rng.randint(n - n // 10, n)
    return rng.randint(1, n)


n, q, kind, crops = A[1], A[2], A[3], A[4]
up = [0, 0] + tree(n, kind)
far = kind in ("path", "arms", "comb", "broom", "bush", "deep")
deep = [0] * (n + 1)
for v in range(2, n + 1):
    deep[v] = deep[up[v]] + 1
if kind in ("path", "arms") and crops > 1:
    block = max(1, n // 50)
    crop = [(v // block) % crops + 1 if rng.random() < 0.8 else rng.randint(1, crops) for v in range(n)]
else:
    crop = [rng.randint(1, crops) for _ in range(n)]
print(n, q)
print(*up[2:])
print(*crop)
for j in range(q):
    a, b = pick(n, far), pick(n, rng.random() < 0.5 and far)
    if rng.random() < 0.5:
        a, b = b, a
    c = crop[rng.randrange(n)] if rng.random() < 0.93 else rng.randint(1, n)
    if j % 97 == 0 or n <= 500:
        x, y, first, second = a, b, [], []
        while x != y:
            if deep[x] >= deep[y]:
                first.append(x)
                x = up[x]
            else:
                second.append(y)
                y = up[y]
        total = sum(1 for g in first + [x] + second if crop[g - 1] == c)
        k = max(1, min(n, rng.choice([1, total, total + 1, rng.randint(1, max(1, total)), (total + 1) // 2])))
    else:
        guess = max(1, abs(deep[a] - deep[b]) // crops + 2)
        k = rng.randint(1, min(n, guess))
    print(a, b, c, k)
