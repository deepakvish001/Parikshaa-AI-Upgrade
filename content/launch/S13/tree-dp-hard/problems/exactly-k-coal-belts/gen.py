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


n, share, kind, values, box, top = A[1:7]
if kind == "cater":
    up = [i - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif kind == "comb":
    h = max(2, int(n ** 0.5))
    up = [i - 1 if i <= h or (i - 1) % h else (i - 1) // h for i in range(2, n + 1)]
elif kind == "legs":
    legs = max(2, n // 5)
    up = [1 if i <= legs + 1 else i - legs for i in range(2, n + 1)]
else:
    up = parents(n, kind)
w = arr(n - 1, 1, top)
if values == "same":
    w = [top] * (n - 1)
elif values == "trap":
    # light, heavy, light, heavy, ...: the last belt pushes every heavy one out
    deep = [0] * (n + 1)
    for i, p in enumerate(up, 2):
        deep[i] = deep[p] + 1
    w = [top - rng.randint(0, top // 10) if deep[i] % 2 == 0 else rng.randint(1, 1 + top // 100) for i in range(2, n + 1)]
elif values == "two":
    w = [rng.choice([top, max(1, top // 2)]) for _ in range(n - 1)]
elif values == "near":
    w = [top - rng.randint(0, 2) for _ in range(n - 1)]
if box == 0:
    b = [rng.choice([0, 1, 1, 2, 2, 3]) for _ in range(n)]
elif box < 0:
    b = [n] * n
else:
    b = [rng.randint(1, box) for _ in range(n)]
# the largest number of belts: from the ends up, take each tunnel that both sides allow
left = [0] + b
most = 0
for i in range(n, 1, -1):
    if left[i] and left[up[i - 2]]:
        left[i] -= 1
        left[up[i - 2]] -= 1
        most += 1
if share == 1000:
    k = most
elif share == 1001:
    k = most + 1
else:
    k = most * share // 100
k = min(n - 1, max(1, k))
print(n, k)
print(*b)
print(*up)
print(*w)
