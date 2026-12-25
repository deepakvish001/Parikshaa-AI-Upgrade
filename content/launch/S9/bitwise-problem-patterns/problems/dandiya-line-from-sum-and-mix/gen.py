import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
def line(kind):
    free = 0
    top = (1 << 29) - 1
    if kind in ("tiny", "break", "parity", "overlap", "clash"):
        top = 7
    elif kind in ("small", "sbreak"):
        top = 31
    elif kind in ("same", "allfree") and n <= 100:
        top = 63
    free = rng.randint(0, top)
    if kind == "allfree":
        free = top
    base = rng.randint(0, top)
    rest = top & ~free
    h = []
    for i in range(n):
        v = base & free if i % 2 == 0 else (~base) & free
        if kind in ("same", "allfree", "late", "big"):
            v |= base & rest
        else:
            v |= rng.randint(0, top) & rest
        h.append(v)
    return h
def notes(h):
    return [h[i] + h[i + 1] for i in range(n - 1)], [h[i] ^ h[i + 1] for i in range(n - 1)]
if kind == "random":
    s = arr(n - 1, 0, 9)
    x = arr(n - 1, 0, 5)
elif kind == "zero":
    s, x = [0] * (n - 1), [0] * (n - 1)
elif kind == "clashzero":
    s, x = [2] * (n - 1), [0] * (n - 1)
    s[-1] = 4
else:
    h = line(kind)
    s, x = notes(h)
    at = rng.randint(0, n - 2)
    if kind in ("break", "sbreak"):
        s[at] += 2
    elif kind == "parity":
        s[at] += 1
    elif kind == "overlap":
        x[at] |= 1
        s[at] = x[at] + 2
    elif kind == "clash":
        s[at], x[at] = x[at] + 2 * (7 & ~x[at]), x[at]
    elif kind == "late":
        bit = 1 << 29
        f = [bit - 1 - (1 << 5)] * (n - 1)
        f[0] = 0
        f[-1] = 0
        h = [123456]
        for m in f:
            h.append(h[-1] ^ m)
        s, x = notes(h)
        s[-1] += 64 if not h[-1] & 32 else -64
print(n)
print(*s)
print(*x)
