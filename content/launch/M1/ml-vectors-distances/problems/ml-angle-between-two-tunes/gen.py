import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def num(v):
    return "%.2f" % (v / 100)


for case in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 100000 if kind in ("full", "wide") else rng.choice([100, 300, 2000])
    a = [rng.randint(-top, top) for _ in range(m)]
    if kind == "ints":
        a = [rng.randint(-3, 3) * 100 for _ in range(m)]
        b = [rng.randint(-3, 3) * 100 for _ in range(m)]
    elif kind in ("same", "against"):
        k = rng.randint(1, 9)
        a = [rng.randint(-9999, 9999) for _ in range(m)]
        a[0] = a[0] or 7
        b = [(k if kind == "same" else -k) * x for x in a]
    elif kind == "right":
        m = 2 * m
        a = [rng.randint(-top, top) for _ in range(m)]
        b = []
        for i in range(0, m, 2):
            b += [-a[i + 1], a[i]]
    elif kind == "near":
        b = [max(-100000, min(100000, x + rng.randint(-30, 30))) for x in a]
    else:
        b = [rng.randint(-top, top) for _ in range(m)]
    if kind == "zeros" and case % 2 == 0:
        a = [0] * m
    if kind == "zeros" and case % 3 == 0:
        b = [0] * m
    out += [str(m), " ".join(map(num, a)), " ".join(map(num, b))]
print("\n".join(out))
