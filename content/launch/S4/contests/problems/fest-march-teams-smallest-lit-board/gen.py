import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind, bits = A[1], A[2], A[3], A[4]
top = (1 << bits) - 1


def build(good, mask):
    prefixes, last = [], 0
    out = []
    for i in range(1, n + 1):
        if i in good:
            value = rng.randint(0, top) & mask
        else:
            value = rng.randint(0, top)
            outside = [b for b in range(bits) if not mask >> b & 1]
            value |= 1 << rng.choice(outside)
        out.append(value ^ last)
        last = value
    return out


if kind == "random":
    a = arr(n, 0, top)
elif kind == "equal":
    a = [rng.randint(1, top)] * n
elif kind == "pairs":
    a = []
    while len(a) < n:
        v = rng.randint(0, top)
        a += [v, v]
    a = a[:n]
elif kind == "single_bits":
    a = [1 << rng.randrange(bits) for _ in range(n)]
elif kind == "zeros":
    a = [0 if rng.random() < 0.8 else rng.randint(0, top) for _ in range(n)]
else:
    mask = rng.randint(0, top) & rng.randint(0, top) | 1 << rng.randrange(bits)
    mask &= ~(1 << rng.randrange(bits))
    places = k if kind == "planted" else max(1, k - 1)
    if kind == "end_outside":
        good = set(rng.sample(range(1, n), min(places, n - 1)))
    else:
        good = set(rng.sample(range(1, n), places - 1)) | {n}
    a = build(good, mask)
print(n, k)
print(*a)
