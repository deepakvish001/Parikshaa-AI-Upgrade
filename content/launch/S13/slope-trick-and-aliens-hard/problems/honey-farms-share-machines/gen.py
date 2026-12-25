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


n, share, top, cost, kind, tree = A[1], A[2], A[3], A[4], A[5], A[6]
if tree == "comb":
    up = [i // 2 * 2 - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif tree == "stars":
    size = max(2, int(n ** 0.5))
    up = [1 if i <= size else (i - 2) % (size - 1) + 2 for i in range(2, n + 1)]
elif tree == "three":
    up = [max(1, i - 3) if i % 3 != 1 else i - 1 for i in range(2, n + 1)]
else:
    up = parents(n, tree)
gain = arr(n, 0, top)
toll = arr(n - 1, 0, cost)
if kind == "zero":
    gain = [0] * n
elif kind == "equal":
    gain = [top] * n
    toll = [cost] * (n - 1)
elif kind == "layers":
    deep = [0]
    for p in up:
        deep.append(deep[p - 1] + 1)
    gain = [top - rng.randint(0, top // 9) if d % 2 == 0 else rng.randint(0, top // 9) for d in deep]
elif kind == "few":
    gain = [rng.randint(1, top) if rng.random() < 0.3 else 0 for _ in range(n)]
elif kind == "two":
    gain = [rng.choice([0, top]) for _ in range(n)]
    toll = [rng.choice([0, cost]) for _ in up]
k = max(1, min(n // 2, n // 2 * share // 100))
print(n, k)
print(*gain)
for row in zip(up, toll):
    print(*row)
