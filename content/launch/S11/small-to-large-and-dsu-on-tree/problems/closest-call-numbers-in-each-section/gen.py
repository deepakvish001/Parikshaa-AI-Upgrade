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


n, kind, shape = A[1], A[2], A[3]


def tree(n, shape):
    if shape == "broom":
        half = n // 2
        return [i - 1 for i in range(2, half + 1)] + [half] * (n - max(half, 1))
    if shape == "comb":
        return [max(1, i - 2 if i % 2 == 1 else i - 1) for i in range(2, n + 1)]
    if shape == "twoarms":
        return [max(1, i - 2) for i in range(2, n + 1)]
    return parents(n, shape)


def values(n, kind):
    if kind == "row":
        return list(range(1, n + 1))
    if kind == "rowdown":
        return list(range(n, 0, -1))
    if kind == "shuffled":
        out = list(range(1, n + 1))
        rng.shuffle(out)
        return out
    if kind == "steps":
        out = [3 * i for i in range(1, n + 1)]
        rng.shuffle(out)
        return out
    if kind == "small":
        return rng.sample(range(1, 3 * n + 2), n)
    if kind == "wide":
        return rng.sample(range(1, 10**9 + 1), n)
    if kind == "ends":
        low = list(range(1, n // 2 + 1))
        out = low + [10**9 - i for i in range(n - len(low))]
        rng.shuffle(out)
        return out
    if kind == "shrink":
        gaps = list(range(1, n))
        step = 10**9 // (n * n) if n * n < 10**9 else 0
        out = [1]
        for g in reversed(gaps):
            out.append(out[-1] + (g * step if step else 1 + g // 5000))
        return out[::-1] if rng.random() < 0.5 else out
    if kind == "middle":
        order, todo = [], [(1, n)]
        for lo, hi in todo:
            if lo <= hi:
                mid = (lo + hi) // 2
                order.append(2 * mid)
                todo.append((lo, mid - 1))
                todo.append((mid + 1, hi))
        return order[::-1]
    raise ValueError(kind)


print(n)
if n > 1:
    print(*tree(n, shape))
print(*values(n, kind))
