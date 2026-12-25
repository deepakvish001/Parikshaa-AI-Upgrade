import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p = A[1], A[2], A[3]
print(n, m)
# Args: seed n m p. p >= 0: percent of marked squares. p = -1: chequered map.
# p = -2: many copies of one hook shape and of its mirror image, turned every way.
# p = -3: many copies of one hook shape, turned every way (never flipped).
# p = -4: one patch that snakes over the whole map.
# p = -5: patches of the same size in the same box but of different shapes.
# p = -6: no marked square at all.
if p <= -2:
    g = [["."] * m for _ in range(n)]
    def stamp(top, left, pts):
        for r, c in pts:
            g[top + r][left + c] = "#"
    def turn(pts, times):
        for _ in range(times):
            pts = [(c, -r) for r, c in pts]
        low_r = min(r for r, c in pts)
        low_c = min(c for r, c in pts)
        return [(r - low_r, c - low_c) for r, c in pts]
    hook = [(0, 0), (1, 0), (2, 0), (2, 1)]
    mirror = [(0, 1), (1, 1), (2, 1), (2, 0)]
    five = [
        [(0, 0), (0, 1), (0, 2), (1, 1), (2, 1)],
        [(0, 0), (1, 0), (2, 0), (2, 1), (2, 2)],
        [(0, 1), (1, 0), (1, 1), (1, 2), (2, 1)],
        [(0, 0), (0, 1), (1, 1), (2, 1), (2, 2)],
    ]
    if p in (-2, -3, -5):
        for top in range(0, n - 3, 4):
            for left in range(0, m - 3, 4):
                if p == -5:
                    stamp(top, left, rng.choice(five))
                else:
                    shape = mirror if p == -2 and rng.randrange(2) else hook
                    stamp(top, left, turn(shape, rng.randrange(4)))
    elif p == -4:
        for r in range(n):
            if r % 2 == 0:
                g[r] = ["#"] * m
            else:
                g[r][m - 1 if r % 4 == 1 else 0] = "#"
    for row in g:
        print("".join(row))
    sys.exit()
if p < 0:
    for r in range(n):
        print("".join("#" if (r + c) % 2 == 0 else "." for c in range(m)))
else:
    for r in range(n):
        print("".join("#" if rng.randint(1, 100) <= p else "." for _ in range(m)))
