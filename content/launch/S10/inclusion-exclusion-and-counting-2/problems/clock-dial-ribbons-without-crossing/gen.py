import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]


def inside(n, m, mode):
    order = []
    if mode == "nested":
        return [(i + 1, n - i) for i in range(m)]
    if mode == "side":
        step = n // max(m, 1)
        return [(i * step + 1, i * step + 2) for i in range(m)]
    pegs = sorted(rng.sample(range(1, n + 1), 2 * m))
    opens = m
    closes = 0
    stack = []
    for p in pegs:
        if opens and (not stack or rng.random() < 0.5):
            stack.append(p)
            opens -= 1
        else:
            order.append((stack.pop(), p))
    return order


if kind in ("any", "legal", "nested", "side", "random", "none", "full"):
    n = rng.choice([4, 6, 8, 10, 12])
    m = rng.randint(0, 3)
    if kind == "any":
        n = rng.randint(2, 12)
        m = rng.randint(0, min(n // 2, 3))
    if kind == "none":
        n, m = rng.randint(2, 14), 0
    if kind == "full":
        m = n // 2
    m = min(m, n // 2)
    if kind == "random":
        pegs = rng.sample(range(1, n + 1), 2 * m)
        ties = [(pegs[2 * i], pegs[2 * i + 1]) for i in range(m)]
    else:
        ties = inside(n, m, "side" if kind == "side" else ("nested" if kind == "nested" else "legal"))
else:
    n = 400000
    m = 50000
    if kind == "none":
        m = 0
    if kind == "odd":
        n = 399999
    if kind == "nested":
        ties = inside(n, m, "nested")
    elif kind == "side":
        ties = inside(n, m, "side")
    else:
        pegs = sorted(rng.sample(range(1, n // 2 + 1), m))
        stack = []
        ties = []
        opens = m // 2 * 2
        ties = []
        cells = sorted(rng.sample(range(1, n // 2 + 1), 2 * m))
        left = m
        for p in cells:
            if left and (not stack or rng.random() < 0.5):
                stack.append(p)
                left -= 1
            else:
                ties.append((stack.pop(), p))
        ties = [(2 * a - 1, 2 * b) for a, b in ties]
        if kind == "cross" and m >= 2:
            (a, b), (c, d) = ties[0], ties[1]
            x = sorted([a, b, c, d])
            ties[0], ties[1] = (x[0], x[2]), (x[1], x[3])
rng.shuffle(ties)
ties = [(b, a) if rng.random() < 0.5 else (a, b) for a, b in ties]
print(n, len(ties))
for a, b in ties:
    print(a, b)
