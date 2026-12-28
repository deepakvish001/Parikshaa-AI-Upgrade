import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, top, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def ray(p, q):
    """A whole-number multiple of (p, q) inside the limits; (p, q) itself when it is long."""
    room = top // max(1, abs(p), abs(q))
    k = rng.randint(1, max(1, min(room, 3)))
    return p * k, q * k


for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    pick = kind
    if kind in ("mix", "full"):
        pick = rng.choice(["any", "half", "edge", "line", "ring", "thin"]) if kind == "mix" else "ring"
    p, q = 0, 0
    while p == 0 and q == 0:
        p, q = rng.randint(-top, top), rng.randint(-top, top)
    U = []
    for i in range(a):
        x, y = rng.randint(-top, top), rng.randint(-top, top)
        side = p * y - q * x
        if pick == "half" and side <= 0:
            x, y = (-x, -y) if side else (0, 0)
        elif pick == "edge":
            if rng.random() < 0.6:
                x, y = ray(p, q) if rng.random() < 0.5 else ray(-p, -q)
            elif side < 0:
                x, y = -x, -y
        elif pick == "line":
            x, y = ray(p, q) if rng.random() < 0.5 else ray(-p, -q)
        elif pick == "thin":
            x, y = (p, q) if i % 3 == 0 else (-p, -q)
            if i % 3 == 2:
                x = max(-top, min(top, x + rng.randint(-1, 1)))
                y = max(-top, min(top, y + rng.randint(-1, 1)))
        elif pick == "ring" and side < 0 and rng.random() < 0.7:
            x, y = -x, -y
        if rng.random() < 0.05 and kind != "full":
            x, y = 0, 0
        U.append((x, y))
    rng.shuffle(U)
    out.append(str(a))
    for x, y in U:
        won = rng.randint(0, 1)
        out.append("%d %d %d" % ((x, y, 1) if won else (-x, -y, 0)))
print("\n".join(out))
