import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
inside = list(range(1, n + 1))
out = []
rows = []


def take(i=None):
    if i is None:
        i = rng.randrange(len(inside))
    inside[i], inside[-1] = inside[-1], inside[i]
    x = inside.pop()
    out.append(x)
    rows.append(f"1 {x}")


def give(i=None):
    if i is None:
        i = rng.randrange(len(out))
    out[i], out[-1] = out[-1], out[i]
    x = out.pop()
    inside.append(x)
    rows.append(f"2 {x}")


if kind == "far":
    k = min(n, q * 3 // 8)
    for x in range(n - k + 1, n + 1):
        take(inside.index(x) if n <= 100 else x - 1 if x - 1 < len(inside) else len(inside) - 1)
    while len(rows) < q:
        if out:
            give()
        else:
            take()
elif kind == "waves":
    while len(rows) < q:
        size = max(1, min(n, q // 5))
        for _ in range(size):
            if inside and len(rows) < q:
                take()
        for _ in range(rng.randint(size // 2, size)):
            if out and len(rows) < q:
                give()
elif kind == "churn":
    while len(rows) < q:
        if inside and (not out or (len(out) < 3 and rng.random() < 0.6)):
            take()
        else:
            give()
elif kind == "takes":
    while len(rows) < q:
        if inside:
            take()
        else:
            give()
elif kind == "back":
    half = min(n, q // 2)
    for _ in range(half):
        take()
    while len(rows) < q and out:
        give()
    while len(rows) < q:
        take()
        if len(rows) < q:
            give()
else:
    while len(rows) < q:
        if inside and (not out or rng.random() < 0.5):
            take()
        else:
            give()
print(n, len(rows))
print("\n".join(rows))
