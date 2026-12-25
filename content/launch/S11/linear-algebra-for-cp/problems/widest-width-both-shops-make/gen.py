import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, size, bits, kind = A[1], A[2], A[3], A[4]
hi = (1 << bits) - 1


def span_pick(base):
    v = 0
    for u in base:
        if rng.random() < 0.5:
            v ^= u
    return v


print(t)
for _ in range(t):
    x, y = rng.randint(1, size), rng.randint(1, size)
    if kind == "max":
        x = y = size
    a = arr(x, 0, hi)
    b = arr(y, 0, hi)
    if kind == "shared":
        core = arr(rng.randint(1, 3), 0, hi)
        a = [span_pick(core + [a[0]]) for _ in range(x)]
        b = [span_pick(core + [b[0]]) for _ in range(y)]
    elif kind == "inside":
        b = [span_pick(a[:4]) for _ in range(y)]
    elif kind == "same":
        few = a[:60]
        b = [span_pick(few) for _ in range(y)]
    elif kind == "split":
        a = [v & (hi >> (bits // 2)) for v in a]
        b = [(v & (hi >> (bits // 2))) << (bits // 2) for v in b]
    elif kind == "almost":
        pool = [1 << i for i in range(bits)]
        rng.shuffle(pool)
        a = pool[: max(1, min(x, bits - 1))]
        first = pool[-1]
        b = [first ^ u for u in a[: max(1, min(y, len(a)))]]
    elif kind == "max":
        core = arr(20, 0, hi)
        a[: min(40, x)] = [span_pick(core) if i < 10 else a[i] for i in range(min(40, x))]
    print(len(a), len(b))
    print(*a)
    print(*b)
