import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, mode, top = A[1], A[2], A[3]
size = [0]
out = []


def make(kind, p, x=None):
    size.append(size[p] + (1 if kind <= 2 else -1 if kind <= 4 else 0))
    out.append(f"{kind} {p}" if x is None else f"{kind} {p} {x}")


def heavy():
    if mode == "same":
        return top
    if mode == "two":
        return rng.choice([1, top])
    return rng.randint(1, top)


def ask(p):
    r = rng.random()
    most = size[p] * top
    if r < 0.06:
        w = 0
    elif r < 0.12:
        w = 10**12
    elif r < 0.4:
        w = rng.randint(0, max(1, most // 8))
    else:
        w = rng.randint(0, most + 1)
    out.append(f"6 {p} {w}")


def change(p, kinds):
    k = rng.choice(kinds)
    if k in (3, 4) and size[p] == 0:
        k = rng.choice((1, 2))
    if k <= 2:
        make(k, p, heavy())
    else:
        make(k, p)


if mode in ("pop", "far"):
    # one long plan, then orders on that same plan
    half = q // 2
    for i in range(half):
        make(2 if mode == "far" else rng.choice((1, 2)), i, heavy())
    if mode == "far":
        for i in range(half, q - 1):
            if i % 8 == 0:
                ask(rng.randint(1, len(size) - 1))
            else:
                make(3, half)
        ask(len(size) - 1)
    else:
        while len(out) < q:
            p = half if rng.random() < 0.5 else len(size) - 1
            if rng.random() < 0.5:
                ask(p)
            else:
                change(p, (3, 3, 4, 5))
elif mode == "eat":
    # a long train is built one way and eaten from its top end, step by step
    half = q * 2 // 5
    for i in range(half):
        make(2, i, heavy())
    while len(out) < q:
        p = len(size) - 1
        if len(out) % 3 == 0:
            ask(p)
        elif size[p] == 0:
            make(1, p, heavy())
        else:
            make(3, p)
elif mode == "long":
    # half orders that add, half questions on the long plans
    for i in range(q):
        if i % 2 == 0:
            make(rng.choice((1, 2)), len(size) - 1, heavy())
        else:
            ask(max(0, len(size) - 1 - rng.randint(0, 3)))
else:
    kinds = {"flip": (1, 2, 3, 4, 5, 5, 5), "empty": (1, 2, 3, 3, 4, 4, 5), "add": (1, 1, 2, 2, 2, 3, 4, 5)}
    kinds = kinds.get(mode, (1, 1, 1, 2, 2, 2, 3, 4, 5))
    while len(out) < q:
        near = mode in ("flip", "empty", "add", "same", "two")
        p = max(0, len(size) - 1 - rng.randint(0, 2)) if near else rng.randint(0, len(size) - 1)
        if rng.random() < 0.35:
            ask(p)
        else:
            change(p, kinds)
if not any(x[0] == "6" for x in out):
    out.pop()
    ask(0)
print(len(out))
print(*out, sep="\n")
