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


seed, n, kind = A


def possible(degs, D):
    if n == 2:
        return D == 1
    inner = sorted((x for x in degs if x > 1), reverse=True)
    if D < 2 or D > len(inner) + 1:
        return False
    room = [0] * D
    for p, x in zip(sorted(range(1, D), key=lambda p: -min(p, D - p)), inner):
        room[min(p, D - p) - 1] += x - (p > 1) - (p < D - 1)
    top = D - 1
    for x in inner[D - 1:]:
        while top > 0 and not room[top]:
            top -= 1
        if top == 0:
            return False
        room[top] -= 1
        room[top - 1] += x - 1
    return True


def smallest(degs):
    lo, hi = 1, sum(1 for x in degs if x > 1) + 1
    while lo < hi:
        mid = (lo + hi) // 2
        if possible(degs, mid):
            hi = mid
        else:
            lo = mid + 1
    return lo


def from_counts(k, low, high):
    inner = []
    while len(inner) < k:
        inner.append(rng.randint(low, high))
    total = sum(x - 2 for x in inner) + 2
    if len(inner) + total > n:
        inner = [3] * ((n - 2) // 2)
        total = len(inner) + 2
    rest = n - len(inner) - total
    return inner + [2] * rest + [1] * total


if kind.startswith("three"):
    inner = [3] * ((n - 2) // 2)
    degs = inner + [2] * (n - 2 * len(inner) - 2) + [1] * (len(inner) + 2)
elif kind.startswith("mixed"):
    degs = from_counts(n // 6 + 1, 2, 9)
elif kind == "star":
    degs = [n - 1] + [1] * (n - 1)
elif kind == "line":
    degs = [1, 1] + [2] * (n - 2)
elif kind.startswith("broom"):
    big = n // 2
    degs = [big] + [2] * (n - big - 1) + [1] * big
else:
    degs = [1] * n
    for p in parents(n, rng.choice(["random", "deep", "binary", "path"])):
        degs[p - 1] += 1
    for i in range(1, n):
        degs[i] += 0
rng.shuffle(degs)
top = sum(1 for x in degs if x > 1) + 1 if n > 2 else 1
low = smallest(degs)
if kind.endswith("-low"):
    D = low
elif kind.endswith("-below"):
    D = low - 1
elif kind.endswith("-high"):
    D = top
elif kind.endswith("-over"):
    D = top + 1
elif kind.endswith("-next"):
    D = low + 1
else:
    D = rng.randint(1, n - 1)
if kind.startswith("bad"):
    i = rng.randrange(n)
    degs[i] += 1 if degs[i] < n - 1 else -1
    D = low
D = min(max(D, 1), n - 1)
print(n, D)
print(*degs)
