import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]


def run(T, x, k):
    top = max(map(abs, x))
    x = [v / top for v in x]
    g = 0.0
    for _ in range(k):
        w = [sum(a * b for a, b in zip(r, x)) for r in T]
        g = max(map(abs, w))
        if g < 1e-4:
            return None
        x = [v / g for v in w]
    return x + [g]


out = [str(t)]
for _ in range(t):
    big = kind in ("full", "plus")
    m = n if big else rng.randint(1, n)
    while True:
        steps = k if big else rng.randint(1, k)
        if kind == "small":
            T = [[rng.randint(-30, 30) / 100 for _ in range(m)] for _ in range(m)]
        elif kind == "minus":
            T = [[-rng.randint(0, 6) for _ in range(m)] for _ in range(m)]
        elif kind == "plus":
            T = [[rng.randint(0, 99) / 10 for _ in range(m)] for _ in range(m)]
        else:
            T = [[rng.randint(-6, 6) for _ in range(m)] for _ in range(m)]
        x = [rng.randint(-9, 9) for _ in range(m)]
        if not any(x):
            continue
        if big:
            break
        one = run(T, x, steps)
        two = run(T, [v + 1e-9 * rng.uniform(-1, 1) for v in x], steps)
        if one and two and max(abs(a - b) for a, b in zip(one, two)) < 1e-6:
            break
    out.append("%d %d" % (m, steps))
    out += [" ".join("%g" % v for v in r) for r in T]
    out.append(" ".join(map(str, x)))
print("\n".join(out))
