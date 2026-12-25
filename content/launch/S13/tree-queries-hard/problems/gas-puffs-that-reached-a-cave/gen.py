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


def tree(n, kind):
    # parent of cave 2..n, always a smaller number
    if kind == "arms":
        return [max(1, i - 2) for i in range(2, n + 1)]
    if kind == "comb":
        half = (n + 1) // 2
        return [i - 1 if i <= half else i - half for i in range(2, n + 1)]
    if kind == "bush":
        k = max(1, int(n ** 0.5))
        return [i - k if i > k + 1 else 1 for i in range(2, n + 1)]
    return parents(n, kind)


def low(n):
    # a cave with a large number: deep in the long kinds of mine
    return n - rng.randint(0, min(n - 1, 3))

n, q, kind, mode, wide, late = A[1], A[2], A[3], A[4], A[5], A[6]
print(n, q)
print(*tree(n, kind))
print(*arr(n - 1, 1, wide))
if mode == "burst":
    times = sorted(rng.choice([0, late // 2, late]) for _ in range(q))
elif mode == "end":
    times = sorted([rng.randint(0, 5) for _ in range(q // 2)] + [late - rng.randint(0, 5) for _ in range(q - q // 2)])
else:
    times = sorted(arr(q, 0, late))
is_open, few = [], max(2, n // 20)
state = set()
for i, t in enumerate(times):
    r = rng.random()
    v = low(n) if mode == "deep" and rng.random() < 0.7 else rng.randint(1, few if mode == "again" else n)
    if i == q - 1 or r < (0.7 if mode == "asks" else 0.4):
        print(3, t, v)
    elif is_open and r > (0.5 if mode == "again" else 0.75):
        k = rng.randrange(len(is_open))
        is_open[k], is_open[-1] = is_open[-1], is_open[k]
        v = is_open.pop()
        state.discard(v)
        print(2, t, v)
    elif v in state:
        print(3, t, v)
    else:
        state.add(v)
        is_open.append(v)
        print(1, t, v)
