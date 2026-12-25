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


n, kind, top = A[1], A[2], A[3]
if kind in ("path", "ruler"):
    pairs = [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    pairs = [(1, i) for i in range(2, n + 1)]
elif kind == "cater":
    half = (n + 1) // 2
    pairs = [(i - 1, i) if i <= half else (i - half, i) for i in range(2, n + 1)]
elif kind in ("twostars", "bridge"):
    half = n // 2
    pairs = [(1, i) for i in range(2, half + 1)] + [(half + 1, i) for i in range(half + 2, n + 1)] + [(1, half + 1)]
else:
    pairs = [(p, i + 2) for i, p in enumerate(parents(n, "random" if kind in ("flat", "rise", "fall") else kind))]
m = len(pairs)
if kind == "ruler":
    ws = [min(top, 1 + ((i + 1) & -(i + 1)).bit_length() * 7 + rng.randint(0, 2)) for i in range(m)]
elif kind == "flat":
    ws = [top] * m
elif kind == "rise":
    ws = sorted(rng.randint(1, top) for _ in range(m))
elif kind == "fall":
    ws = sorted((rng.randint(1, top) for _ in range(m)), reverse=True)
elif kind == "bridge":
    ws = [rng.randint(max(1, top - top // 10), top) for _ in range(m)]
    ws[-1] = top
elif kind in ("path", "star", "cater") and A[0] % 2:
    ws = [min(top, 1 + i * top // n) for i in range(m)]
else:
    ws = [rng.randint(1, top) for _ in range(m)]
names = list(range(1, n + 1))
rng.shuffle(names)
order = list(range(m))
rng.shuffle(order)
print(n)
for i in order:
    a, b = names[pairs[i][0] - 1], names[pairs[i][1] - 1]
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b, ws[i])
