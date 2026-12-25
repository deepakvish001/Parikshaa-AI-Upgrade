# Args: seed n m a b [mode]. Prints one test: an n x m grid of digits and the plot size a x b.
# a <= 0 (or b <= 0) means a random value in 1..n (1..m); values above n (m) are clipped.
# Modes: random (default), smooth (a gentle terrain: levels change slowly, so spreads vary),
#        patch (random digits with a few flat patches of different levels planted in it),
#        stripes (each row one level: many equally flat plots), plain (one level everywhere),
#        two (only the levels 4 and 5).
# Mode twin: two flat plots, top right and bottom left, in noise (the tie goes to the smaller row).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, a, b = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
a = rng.randint(1, n) if a <= 0 else min(a, n)
b = rng.randint(1, m) if b <= 0 else min(b, m)
if mode == "twin":
    g = [[rng.randint(0, 9) for _ in range(m)] for _ in range(n)]
    lv = rng.randint(0, 9)
    for r0, c0 in ((0, m - b), (n - a, 0)):
        for r in range(r0, r0 + a):
            for c in range(c0, c0 + b):
                g[r][c] = lv
elif mode == "smooth":
    sr, sc = max(1, n // 6), max(1, m // 6)
    base = [[rng.randint(0, 9) for _ in range(m // sc + 2)] for _ in range(n // sr + 2)]
    g = [[min(9, max(0, (base[r // sr][c // sc] + base[r // sr + 1][c // sc + 1]) // 2 + (1 if rng.random() < 0.05 else 0))) for c in range(m)] for r in range(n)]
elif mode == "patch":
    g = [[rng.randint(0, 9) for _ in range(m)] for _ in range(n)]
    for _ in range(rng.randint(1, 4)):
        lv = rng.randint(0, 9)
        r0, c0 = rng.randint(0, n - a), rng.randint(0, m - b)
        for r in range(r0, r0 + a):
            for c in range(c0, c0 + b):
                g[r][c] = min(9, lv + (1 if rng.random() < 0.2 else 0))
elif mode == "stripes":
    levels = [rng.randint(0, 9) for _ in range(n)]
    g = [[levels[r]] * m for r in range(n)]
elif mode == "plain":
    lv = rng.randint(0, 9)
    g = [[lv] * m for _ in range(n)]
elif mode == "two":
    g = [[rng.choice([4, 5]) for _ in range(m)] for _ in range(n)]
else:
    g = [[rng.randint(0, 9) for _ in range(m)] for _ in range(n)]
print(n, m, a, b)
for row in g:
    print("".join(map(str, row)))
