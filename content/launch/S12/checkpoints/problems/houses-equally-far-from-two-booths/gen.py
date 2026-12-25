import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    if kind in ("small", "diag", "line", "odd"):
        lim = A[3]
        w, h = rng.randint(1, lim), rng.randint(1, lim)
        while True:
            ax, bx = rng.randint(0, w), rng.randint(0, w)
            ay, by = rng.randint(0, h), rng.randint(0, h)
            if kind == "diag":
                d = rng.randint(1, min(w, h))
                ax, ay = rng.randint(0, w - d), rng.randint(0, h - d)
                bx, by = ax + d, ay + d
                if rng.random() < 0.5:
                    ay, by = by, ay
                if rng.random() < 0.5:
                    ax, ay, bx, by = bx, by, ax, ay
            elif kind == "line":
                if rng.random() < 0.5:
                    by = ay
                else:
                    bx = ax
            if (ax, ay) != (bx, by) and (kind != "odd" or (ax + ay + bx + by) % 2):
                break
    else:
        w = h = 10**9
        d = rng.randint(1, 10**8)
        if kind == "bigdiag":
            d = 2 * rng.randint(1, 3)
            ax = rng.randint(0, 10**9 - d)
            ay = rng.randint(0, 10**9 - d)
            bx, by = ax + d, ay + d
        elif kind == "corner":
            ax, ay, bx, by = 0, 0, 10**9 - i % 2, 10**9 - i % 2
        elif kind == "edge":
            ax, ay, bx, by = 0, rng.randint(0, h), w, rng.randint(0, h)
        elif kind == "near":
            ax = ay = rng.randint(10**8, 9 * 10**8)
            bx, by = ax + rng.choice((-1, 1)), ay + rng.choice((-1, 1))
        else:
            ax, bx = rng.randint(0, w), rng.randint(0, w)
            ay, by = rng.randint(0, h), rng.randint(0, h)
            if (ax, ay) == (bx, by):
                bx = (bx + 2) % w
    print(w, h, ax, ay, bx, by)
